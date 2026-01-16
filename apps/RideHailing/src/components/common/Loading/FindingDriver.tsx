import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Dimensions,
    Easing,
    StyleSheet,
    Text,
    View
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AppButton from '../AppButton'; // adjust path
import LoadingGif from '../LoadingGif/LoadingGif';
import PowerdBy from '../PowerdBy';

interface Props {
  onClick?: () => void;
  vehicleType?: 'bike' | 'car' | 'auto' | 'default';
  size?: number;
  sequential?: boolean;
  loadingText?: string;
  showButton?: boolean;
  showPowerdBy?: boolean
}

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const FindingDriver: React.FC<Props> = ({
  vehicleType,
  size,
  sequential,
  loadingText,
  showPowerdBy = false
}) => {
  const translateAnim = useRef(new Animated.Value(-SCREEN_WIDTH)).current;

  useEffect(() => {
    const loopAnimation = () => {
      translateAnim.setValue(-SCREEN_WIDTH);
      Animated.timing(translateAnim, {
        toValue: SCREEN_WIDTH,
        duration: 1600,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start(() => loopAnimation());
    };
    loopAnimation();
  }, [translateAnim]);

  return (
    <View style={styles.container}>
      {/* Title & Image */}
      <View style={styles.textContainer}>
        <LoadingGif sequential={sequential} size={size} type={vehicleType} />
        {loadingText && <Text style={styles.title}>{loadingText}</Text>}
      </View>

      {/* Shimmer Progress Bar */}
      <View style={styles.progressBarBackground} pointerEvents="none">
        <View style={styles.shimmerContainer} pointerEvents="none">
          <Animated.View
            pointerEvents="none"
            style={[
              styles.gradient,
              {transform: [{translateX: translateAnim}]},
            ]}>
            <LinearGradient
              colors={['#00ADEF',"#45c0f1ff","#74cff3ff"]}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{flex: 1}}
            />
          </Animated.View>
        </View>
      </View>
      {showPowerdBy && <PowerdBy />}
    </View>
  );
};

export default FindingDriver;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: "#fff",
  },
  textContainer: {
    alignItems: 'center',
    gap: 20,
    marginBottom: 24,
  },
  icon: {
    width: 90,
    height: 90,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111',
  },
  progressBarBackground: {
    width: '85%',
    height: 12,
    backgroundColor: '#e5e7eb',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 24,
  },
  shimmerContainer: {
    flex: 1,
    overflow: 'hidden',
  },
  gradient: {
    width: '50%',
    height: '100%',
  },
  button: {
    alignSelf: 'stretch',
  },
});
