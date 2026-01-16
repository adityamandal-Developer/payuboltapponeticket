import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import { FlatList, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import uuid from 'react-native-uuid';
import ClockIcon from '../../assets/icons/ClockIcon';
import LocationIcon from '../../assets/icons/LocationIcon';
import AppButton from '../../components/common/AppButton';
import InputField from '../../components/common/InputField';
import FindingDriver from '../../components/common/Loading/FindingDriver';
import ScreenHeader from '../../components/common/ScreenHeader';
import SectionContainer from '../../components/layout/SectionContainer';
import { useLocationSelectionContext } from '../../context/LocationSelectionContext';
import { AuthScreens, AuthStackNavigationProp } from '../../navigation/AuthStack';
import EventManager from '../../utils/EventManager';
import { formatDistance } from '../../utils/formatDistance';
import MapComponent from './MapComponent';
import { useAppPropsContext } from '../../context/AppPropsContext';
import { GOOGLE_MAPS_API_KEY } from '../../utils/env';
import ErrorState from '../../components/common/ErrorState/ErrorState';
import PowerdBy from '../../components/common/PowerdBy';

type Coordinates = { lat: number; lng: number };

type Prediction = {
  place_id: string;
  description: string;
  distance_meters?: number;
  structured_formatting?: {
    main_text?: string;
    secondary_text?: string;
  };
};

type PlacesAutocompleteResponse = {
  predictions: Prediction[];
  status: string;
};

type PlaceDetailsResponse = {
  result?: {
    geometry?: {
      location?: Coordinates;
    };
    formatted_address?: string;
    name?: string;
  };
  status: string;
};

const LocationSelectionScreen = () => {
  const { onPressBackRideFlow } = useAppPropsContext();
  const { navigate } = useNavigation<AuthStackNavigationProp>();
  const {
    mutate,
    error,
    title,
    loading,
    setPickupCordinates,
    pickupAddress,
    setPickupAddress,
    hasCenteredRef,
    pickupCordinates,
    selectedInput,
    setSelectedInput,
    dropoffAddress,
    setDropoffAddress,
    dropoffCordinates,
    setDropoffCordinates,
  } = useLocationSelectionContext();

  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [showPrediction, setShowPrediction] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const sessionTokenRef = useRef<string>(uuid.v4() as string);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pickupInputRef = useRef<TextInput>(null);
  const dropoffInputRef = useRef<TextInput>(null);

  const handleSearchClick = () => {
    const pickupCoordsString = pickupCordinates
      ? `${pickupCordinates.latitude.toFixed(6)},${pickupCordinates.longitude.toFixed(6)}`
      : '';
    const dropoffCoordsString = dropoffCordinates
      ? `${dropoffCordinates.latitude.toFixed(6)},${dropoffCordinates.longitude.toFixed(6)}`
      : '';
    const payload = { location: { start: pickupCoordsString, startAddress: pickupAddress, end: dropoffCoordsString, endAddress: dropoffAddress } };

    mutate(payload, res => {
      if (res.result) {
        navigate(AuthScreens.RideSelectionScreen, res.result);
      }
    });
  };

  const fetchPredictions = async (sessiontoken: string, query: string): Promise<void> => {
    try {
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      let origin = null;
      if (pickupCordinates?.latitude && pickupCordinates?.longitude) {
        origin = `&origin=${pickupCordinates.latitude},${pickupCordinates.longitude}`;
      }

      const url =
        `https://maps.googleapis.com/maps/api/place/autocomplete/json` +
        `?input=${encodeURIComponent(query)}` +
        `&key=${GOOGLE_MAPS_API_KEY}` +
        `&language=en` +
        `&sessiontoken=${sessiontoken}` +
        origin;

      const res = await fetch(url, { signal: abortRef.current.signal });
      const json: PlacesAutocompleteResponse = await res.json();

      if (json.status !== 'OK' && json.status !== 'ZERO_RESULTS') {
        console.warn('Autocomplete status:', json.status);
      }
      setPredictions(json.predictions ?? []);
      sessionTokenRef.current = uuid.v4() as string;
    } catch (e) {
      if ((e as any).name !== 'AbortError') {
        console.warn('Autocomplete error', e);
      }
    }
  };

  const onSelectPrediction = async (p: Prediction): Promise<void> => {
    try {
      if (abortRef.current) abortRef.current.abort();
      abortRef.current = new AbortController();

      const detailsUrl =
        `https://maps.googleapis.com/maps/api/place/details/json` +
        `?place_id=${p.place_id}` +
        `&fields=geometry,formatted_address,name` +
        `&key=${GOOGLE_MAPS_API_KEY}` +
        `&sessiontoken=${sessionTokenRef.current}`;

      const res = await fetch(detailsUrl, { signal: abortRef.current.signal });
      const json: PlaceDetailsResponse = await res.json();
      const loc = json.result?.geometry?.location ?? null;
      hasCenteredRef.current = false;

      if (selectedInput === 'pickup') {
        setPickupCordinates({ latitude: loc?.lat ?? 0, longitude: loc?.lng ?? 0 });
        setPickupAddress(p.description);

        pickupInputRef.current?.blur();

        // ✅ Log pickup suggestion selected
        EventManager.trackEvent('Pickup_location_from_suggestions_selected', {
          latitude: loc?.lat,
          longitude: loc?.lng,
          address: p.description,
        });
      } else if (selectedInput === 'dropoff') {
        setDropoffCordinates({ latitude: loc?.lat ?? 0, longitude: loc?.lng ?? 0 });
        setDropoffAddress(p.description);

        dropoffInputRef.current?.blur();

        // ✅ Log drop suggestion selected
        EventManager.trackEvent('Drop_location_from_suggestions_selected', {
          latitude: loc?.lat,
          longitude: loc?.lng,
          address: p.description,
        });
      }

      setPredictions([]);
      setShowPrediction(false);
      sessionTokenRef.current = uuid.v4() as string;
    } catch (e) {
      if ((e as any).name !== 'AbortError') {
        console.warn('Place details error', e);
      }
    }
  };

  const schedule = (text: string) => {
    const q = text.trim();
    if (q.length >= 3) setShowPrediction(true);
    else {
      setShowPrediction(false);
      setPredictions([]);
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (q.length < 3) return;

    debounceRef.current = setTimeout(() => {
      fetchPredictions(sessionTokenRef.current, q);
    }, 400);
  };

  const onChangePickupAddress = async (text: string) => {
    setPickupAddress(text);
    setSelectedInput('pickup');

    if (text.trim().length === 0) {
      setPickupCordinates(null as any);
      setShowPrediction(false);
      setPredictions([]);
      return;
    }

    schedule(text);
  };

  const onChangeDropoffAddress = async (text: string) => {
    setDropoffAddress(text);
    setSelectedInput('dropoff');

    if (text.trim().length === 0) {
      setDropoffCordinates(null as any);
      setShowPrediction(false);
      setPredictions([]);
      return;
    }

    schedule(text);
  };

  const isButtonDisabled =
    !pickupCordinates?.latitude ||
    !pickupCordinates?.longitude ||
    !dropoffCordinates?.latitude ||
    !dropoffCordinates?.longitude;

  const getHeaderTitle = () => {
    if (selectedInput === 'pickup') return 'Set your Pickup';
    if (selectedInput === 'dropoff') return 'Set your Dropoff';
    if (!pickupAddress) return 'Set your pickup';
    return 'Set your Destination';
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={{ flex: 1 }} >
          <MapComponent />
          <View style={styles.root}>
            {!loading && !error && <>
              <View style={styles.handle} />
              <ScreenHeader title={getHeaderTitle()} onBackPress={() => {
                onPressBackRideFlow && onPressBackRideFlow();
              }} />
            </>}

            {!!error ?
              <ErrorState
                title={title}
                message={error}
                onButtonPress={(onPressBackRideFlow)}
                additionalDataForEvents={{
                  pickupCordinates: `${pickupCordinates?.latitude.toFixed(6)},${pickupCordinates?.longitude.toFixed(6)}`,
                  pickupAddress,
                  dropoffCordinates: `${dropoffCordinates?.latitude.toFixed(6)},${dropoffCordinates?.longitude.toFixed(6)}`,
                  dropoffAddress
                }}
              />
              : loading ? (
                <FindingDriver sequential size={140} showButton={false} loadingText='Looking for the best available rides in your area' />
              ) : (
                <>
                  <SectionContainer showHeader={false} style={{ marginTop: 8, marginBottom: 16 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }} >
                      <View style={{ padding: 6, borderRadius: 999, backgroundColor: '#068AFF33' }}>
                        <View
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 999,
                            backgroundColor: '#068AFF',
                          }}
                        />
                      </View>

                      <InputField
                        inputRef={pickupInputRef}
                        selectedInput="pickup"
                        value={pickupAddress}
                        onChangeText={onChangePickupAddress}
                        setShowPrediction={setShowPrediction}
                        hasCenteredRef={hasCenteredRef}
                        setSelectedInput={setSelectedInput}
                        placeholder="Select Pickup"
                        placeholderTextColor="#00ADEF"
                        trackClickEvent
                      />
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ marginRight: 6 }}>
                        <LocationIcon size={24} color="#D83232" />
                      </View>
                      <InputField
                        inputRef={dropoffInputRef}
                        selectedInput="dropoff"
                        value={dropoffAddress}
                        onChangeText={onChangeDropoffAddress}
                        setShowPrediction={setShowPrediction}
                        hasCenteredRef={hasCenteredRef}
                        setSelectedInput={setSelectedInput}
                        placeholder="Enter Destination"
                        placeholderTextColor="#00ADEF"
                        trackClickEvent
                      />
                    </View>
                  </SectionContainer>
                  {showPrediction && !!predictions.length && (
                    <View style={styles.suggestionsSection}>
                      <FlatList
                        data={predictions}
                        // style={{ flex: 1}}
                        keyExtractor={item => item.place_id}
                        keyboardShouldPersistTaps="handled"
                        ItemSeparatorComponent={() => <View style={styles.separator} />}
                        renderItem={({ item }) => (
                          <TouchableOpacity onPress={() => onSelectPrediction(item)} style={styles.row}>
                            <View style={styles.leftColumn}>
                              <View style={styles.iconContainer}>
                                <ClockIcon size={18} color="#111827" />
                              </View>
                              {!!item?.distance_meters && (
                                <Text style={styles.distanceText}>
                                  {formatDistance(item.distance_meters)}
                                </Text>
                              )}
                            </View>
                            <View style={styles.rightColumn}>
                              <Text style={styles.mainText} numberOfLines={1}>
                                {item.structured_formatting?.main_text ?? item.description}
                              </Text>
                              {!!item.structured_formatting?.secondary_text && (
                                <Text style={styles.secondaryText} numberOfLines={1}>
                                  {item.structured_formatting.secondary_text}
                                </Text>
                              )}
                            </View>
                          </TouchableOpacity>
                        )}
                      />
                    </View>
                  )}
                </>
              )}

            {!error && <View style={{ marginBottom: 20 }}>
              <AppButton
                title="Next"
                variant="primary"
                onPress={handleSearchClick}
                loading={loading}
                disabled={isButtonDisabled}
              />
            </View>}
            <PowerdBy />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

export default LocationSelectionScreen;

const styles = StyleSheet.create({
  root: {
    marginTop: -20,
    paddingHorizontal: 12,
    paddingVertical: 2,
    gap: 0,
    borderTopRightRadius: 26,
    borderTopLeftRadius: 26,
    backgroundColor: '#F8F8F8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 16,
    flexShrink: 1
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#C9CDD2',
    marginTop: 8,
    marginBottom: 8,
  },
  iconColumn: {
    width: 32,
    alignItems: 'center',
  },
  textColumn: {
    flex: 1,
    justifyContent: 'space-between',
    paddingLeft: 12,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  locationIcon: {
    width: 32,
    height: 32,
    resizeMode: 'contain',
  },
  dottedLine: {
    flex: 1,
    width: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#ABABAB',
    marginVertical: 4,
  },
  inputSection: {},
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#000',
  },
  suggestionsSection: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    overflow: 'hidden',
    flexShrink: 1

  },
  main: { fontSize: 16, color: '#000' },
  secondary: { fontSize: 12, opacity: 0.7, marginTop: 2, color: '#000' },
  powered: {
    textAlign: 'right',
    fontSize: 10,
    opacity: 0.6,
    padding: 8,
    color: '#000',
  },
  coordsBadge: { padding: 10, backgroundColor: '#f4f4f4', borderRadius: 8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  leftColumn: {
    alignItems: 'center',
    marginRight: 16,
    width: 50,
  },
  iconContainer: {
    marginBottom: 4,
  },
  distanceText: {
    fontSize: 12,
    color: '#7C7C7C',
  },
  rightColumn: {
    flex: 1,
  },
  mainText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 2,
  },
  secondaryText: {
    fontSize: 14,
    color: '#7C7C7C',
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginLeft: 70,
    marginRight: 20,
    justifyContent: "center"
  },
});
