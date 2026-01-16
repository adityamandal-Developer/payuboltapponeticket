import React from 'react'
import { AuthProvider } from '../../context/AuthContext'
import HistoryScreen from './HistoryScreen'
import { AppProps } from '../../App'
import { validateProps } from '../../utils/validateProps'
import { View } from 'react-native'
import { Text } from 'react-native-svg'

type HistoryScreenWithProviderProps = {
  user: AppProps;
  onPressCard: (data: any) => void;
  onPressBookARide: () => void;
}

const HistoryScreenWithProvider = (props: HistoryScreenWithProviderProps) => {
  const validate = validateProps(props.user);
  return (
    validate.success ?
      <AuthProvider user={props.user}>
        <HistoryScreen
          onPressCard={props.onPressCard}
          onPressBookARide={props.onPressBookARide}
        />
      </AuthProvider>
      :
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{validate.message || "Invalid Props"}</Text>
      </View>
  )
}

export default HistoryScreenWithProvider