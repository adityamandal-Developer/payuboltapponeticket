import LottieView from 'lottie-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
// import FastImage from 'react-native-fast-image';

interface Props {
  type?: 'bike' | 'car' | 'auto' | 'default';
  size?: number;
  sequential?: boolean;
}

const LoadingGif: React.FC<Props> = ({
  type = 'default',
  size = 160,
  sequential = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(1);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const animations = [
    require('../../../assets/animations/bike-gif.gif'),
    require('../../../assets/animations/auto-gif.gif'),
    require('../../../assets/animations/taxi-gif.gif'),
  ];

  const getAnimationSource = () => {
    switch (type) {
      case 'bike':
        return require('../../../assets/animations/bike-gif.gif');
      case 'auto':
        return require('../../../assets/animations/auto-gif.gif');
      case 'car':
        return require('../../../assets/animations/taxi-gif.gif');
      default:
        return require('../../../assets/animations/taxi-gif.gif'); // lottie
    }
  };

  useEffect(() => {
    if (sequential) {
      const changeAnimation = () => {
        // Start fade out
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300, // Adjust duration as needed
          useNativeDriver: true,
        }).start(() => {
          // Update indices after fade out completes
          const newCurrentIndex = (currentIndex + 1) % animations.length;
          const newNextIndex = (newCurrentIndex + 1) % animations.length;
          
          setCurrentIndex(newCurrentIndex);
          setNextIndex(newNextIndex);
          
          // Start fade in
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 100, // Adjust duration as needed
            useNativeDriver: true,
          }).start();
        });
      };

      const timer = setTimeout(changeAnimation, 1000); // Total cycle time
      return () => clearTimeout(timer);
    }
  }, [currentIndex, sequential, fadeAnim]);

  // If not sequential, use the simple version
  if (!sequential) {
    return (
      <View style={styles.container}>
        {/* <FastImage
          source={getAnimationSource()}
          style={{ width: size, height: size }}
          resizeMode={FastImage.resizeMode.contain}
        /> */}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim }}>
        {/* <FastImage
          source={animations[currentIndex]}
          style={{ width: size, height: size }}
          resizeMode={FastImage.resizeMode.contain}
        /> */}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingGif;