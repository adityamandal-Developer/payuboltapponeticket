import React, { JSX, useEffect } from 'react';
import {
  Alert,
  Text,
  View,
} from 'react-native';

import { NavigationContainer, NavigationIndependentTree } from '@react-navigation/native';
// import { useLocationPermission } from './hooks/useLocationPermission';
import { openSettings as rnOpenSettings } from 'react-native-permissions';
import AuthStack from './navigation/AuthStack';
import { AuthProvider } from './context/AuthContext';
import { validateProps } from './utils/validateProps';
import { AppPropsProvider } from './context/AppPropsContext';

export type AppProps = {
  name: string;
  contact: number;
  email?: string;
  fcmToken?: string | null;
  onPressBackRideFlow?: () => void;
};
function App(props: AppProps): JSX.Element {
  console.log("enetred")
  const validate = validateProps(props);

  // const {
  //   ensure,
  // } = useLocationPermission({
  //   requireBackground: false,
  //   preferPreciseAndroid: true,
  //   recheckOnAppFocus: true,
  // });

  const onPressOpenSettings: (value?: string) => void = () => {
    void rnOpenSettings();
  };

  // useEffect(() => {
  //   (async () => {
  //     const res = await ensure();
  //     if (res.isBlocked) {
  //       Alert.alert(
  //         'Location permission blocked',
  //         'Please enable location in Settings to continue.',
  //         [
  //           { text: 'Cancel', style: 'cancel' },
  //           { text: 'Open Settings', onPress: onPressOpenSettings },
  //         ]
  //       );
  //     }
  //   })();
  // }, []);

  return (
    <AppPropsProvider onPressBackRideFlow={props.onPressBackRideFlow}>
      <NavigationIndependentTree>
        <NavigationContainer>
          {validate.success
            ?
            <AuthProvider user={props}>
              <AuthStack />
            </AuthProvider>
            :
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text>{validate.message || "Invalid Props"}</Text>
            </View>
          }
        </NavigationContainer>
      </NavigationIndependentTree>
    </AppPropsProvider>
  );
}

export default App;
