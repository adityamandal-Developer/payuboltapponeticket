import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import AppButton from '../AppButton';
import EventManager from '../../../utils/EventManager';

type ErrorStateProps = {
    title: string | null;
    message: string | null;
    onButtonPress?: () => void;
    buttonTitle?: string;
    additionalDataForEvents?:{};
}

const ErrorState = ({ title = 'Sorry', message = 'Some Error', onButtonPress = () => { }, buttonTitle = "Back", additionalDataForEvents }: ErrorStateProps) => {
  useEffect(() => {
    EventManager.trackEvent('Error_screen_shown', {
      title,
      message,
      ...additionalDataForEvents
    })
  }, [])
    return (
        <View style={styles.sheetContent}>
          <Image
            style={styles.failureIcon}
            source={require('../../../assets/images/exclaim.png')}
          />
          <Text style={styles.failureTitle}>{title}</Text>
          <Text style={styles.sheetMessage}>
            {message}
          </Text>
          <AppButton
            title={buttonTitle}
            onPress={onButtonPress}
            style={{ width: '100%' }}
            variant="primary"
          />
        </View>
    )
}

export default ErrorState

const styles = StyleSheet.create({
    sheetContent: {
    alignItems: 'center',
    gap: 8,
    marginVertical: 16
  },
  failureTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000ff',
    marginBottom: 8,
  },
  sheetMessage: {
    fontSize: 16,
    color: '#000000',
    marginBottom: 10,
    lineHeight: 22,
  },
    failureIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
    marginBottom: 10,
  },
})