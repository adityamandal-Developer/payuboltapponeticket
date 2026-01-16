import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import EventManager from '../../utils/EventManager';
import CloseIcon from '../../assets/icons/CloseIcon';

interface InputFieldProps {
  inputRef?: React.RefObject<TextInput>;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  placeholderTextColor?: string;
  label?: string;
  secureTextEntry?: boolean;
  selectedInput?: 'pickup' | 'dropoff';
  setShowPrediction: (value: boolean) => void;
  hasCenteredRef: React.MutableRefObject<boolean>;
  setSelectedInput: React.Dispatch<React.SetStateAction<'pickup' | 'dropoff'>>;
  trackClickEvent?: boolean;
  onFocus?: () => void;
  onPress?: () => void;
}

const InputField: React.FC<InputFieldProps> = ({
  inputRef,
  value,
  onChangeText,
  onPress,
  placeholder,
  placeholderTextColor,
  label,
  secureTextEntry = false,
  selectedInput,
  setShowPrediction,
  hasCenteredRef,
  setSelectedInput,
  trackClickEvent = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    hasCenteredRef.current = false;

    setShowPrediction(false)

    if (selectedInput === 'pickup') {
      setSelectedInput('pickup');
    } else {
      setSelectedInput('dropoff');
    }

    // ✅ Fire CleverTap event only if enabled
    if (trackClickEvent) {
      const eventName =
        selectedInput === 'pickup'
          ? 'Pickup_Location_Clicked'
          : 'Drop_Location_Clicked';

      EventManager.trackEvent(eventName, {
        timestamp: new Date().toISOString(),
      });
    }
  };

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          autoCapitalize="none"
          onFocus={handleFocus}
          onBlur={() => setIsFocused(false)}
          numberOfLines={1}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          selection={!isFocused ? {start: 0, end: 0} : {start: value.length, end: value.length}}
        />

        {isFocused && value.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={() => onChangeText('')}>
            <CloseIcon size={24} color="black" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    flex: 1,
  },
  label: {
    marginBottom: 4,
    fontSize: 14,
    color: '#333',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    height: 48,
    padding: 12,
    fontSize: 14,
    color: '#000',
    backgroundColor: 'transparent',
    flex: 1,
    paddingRight: 36,
  },
  clearButton: {
    position: 'absolute',
    right: 10,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});

export default InputField;
