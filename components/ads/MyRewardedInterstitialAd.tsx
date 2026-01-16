// import React, { useEffect, useState } from 'react';
// import { Button, View, Text } from 'react-native';
// import {
//   RewardedInterstitialAd,
//   AdEventType,
//   TestIds,
// } from 'react-native-google-mobile-ads';

// const adUnitId = __DEV__
//   ? TestIds.REWARDED_INTERSTITIAL
//   : 'ca-app-pub-2443134648876784/7994336206';

// const rewardedInterstitial = RewardedInterstitialAd.createForAdRequest(adUnitId);

// export default function MyRewardedInterstitialAd() {
//   const [loaded, setLoaded] = useState(false);
//   const [rewardEarned, setRewardEarned] = useState(false);

//   useEffect(() => {
//     const loadedListener = rewardedInterstitial.addAdEventListener(
//       AdEventType.LOADED,
//       () => {
//         setLoaded(true);
//         console.log('Ad loaded');
//       }
//     );

//     const errorListener = rewardedInterstitial.addAdEventListener(
//       AdEventType.ERROR,
//       error => {
//         console.error('Ad error:', error);
//       }
//     );

//     const rewardListener = rewardedInterstitial.addAdEventListener(
//       // Directly use the string "earnedReward"
//       'earnedReward' as any,
//       reward => {
//         console.log('Reward earned:', reward);
//         setRewardEarned(true);
//       }
//     );

//     rewardedInterstitial.load();

//     return () => {
//       loadedListener();
//       errorListener();
//       rewardListener();
//     };
//   }, []);

//   const showAd = () => {
//     if (loaded) {
//       rewardedInterstitial.show();
//       setLoaded(false);
//       setRewardEarned(false);
//     } else {
//       console.warn('Ad not loaded yet.');
//     }
//   };

//   return (
//     <View>
//       <Button title="Show Rewarded Interstitial Ad" onPress={showAd} disabled={!loaded} />
//       {rewardEarned && <Text>🎉 Reward earned! Thanks for watching the ad.</Text>}
//     </View>
//   );
// }
