import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Button } from '../../components/common/Button/Button'
import { useNavigation } from '@react-navigation/native'
import { OfflineScreens, OfflineStackNavigationProp } from '../../navigation/OfflineStack'

const OfflineScreen = () => {
  const {navigate} = useNavigation<OfflineStackNavigationProp>();
  const handleMyTicketClick = () => {
    navigate(OfflineScreens.History, {isOffline: true});
  }
  return (
    <View>
      <Button
      children={'My Tickets'}
      onPress={handleMyTicketClick}
      />
    </View>
  )
}

export default OfflineScreen

const styles = StyleSheet.create({})