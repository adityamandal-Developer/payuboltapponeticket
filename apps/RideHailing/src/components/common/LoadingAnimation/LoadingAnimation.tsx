import LottieView from 'lottie-react-native';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

interface Props {
  type?: 'bike' | 'car' | 'auto' | 'default';
  size?: number;
  sequential?: boolean; // 👈 new prop
}

const LoadingAnimation: React.FC<Props> = ({
  type = 'default',
  size = 160,
  sequential = false,
}) => {
  const lottieRef = useRef<LottieView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const animations = [
    require('../../../assets/animations/bike.json'),
    require('../../../assets/animations/rickshaw.json'),
    require('../../../assets/animations/taxi.json'),
  ];

  const getAnimationSource = () => {
    switch (type) {
      case 'bike':
        return require('../../../assets/animations/bike.json');
      case 'auto':
        return require('../../../assets/animations/rickshaw.json');
      case 'car':
        return require('../../../assets/animations/taxi.json');
      default:
        return require('../../../assets/animations/bike.json');
    }
  };

  useEffect(() => {
    if (sequential && lottieRef.current) {
      // Automatically move to the next animation when one finishes
      const timer = setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % animations.length);
      }, 1000); // 👈 Adjust duration based on actual animation lengths
      return () => clearTimeout(timer);
    }
  }, [currentIndex, sequential]);

  return (
    <View style={styles.container}>
      <LottieView
        ref={lottieRef}
        source={sequential ? animations[currentIndex] : getAnimationSource()}
        autoPlay
        loop={!sequential}
        style={{ width: size, height: size }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LoadingAnimation;



// import LottieView from 'lottie-react-native';
// import React from 'react';
// import { StyleSheet, View } from 'react-native';

// interface Props {
//   type?: 'bike' | 'car' | 'auto' | 'default';
//   size?: number;
// }

// const LoadingAnimation: React.FC<Props> = ({ type = 'default', size = 160 }) => {
//   const getAnimationSource = () => {
//     switch (type) {
//       case 'bike':
//         return require('../../../assets/animations/bike.json');
//       case "auto":
//         return require("../../../assets/animations/rickshaw.json");
//       case "car":
//         return require("../../../assets/animations/taxi.json");
//       // default:
//       //   return require("../../../assets/animations/defaultLoading.json");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <LottieView
//         source={getAnimationSource()}
//         autoPlay
//         loop
//         style={{ width: size, height: size }}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// export default LoadingAnimation;
