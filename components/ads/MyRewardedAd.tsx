// import React, { useEffect, useState } from 'react';
// import { Button, View, Text } from 'react-native';
// import {
//   RewardedAd,
//   RewardedAdEventType,
//   TestIds,
// } from 'react-native-google-mobile-ads';

// const adUnitId = __DEV__
//   ? TestIds.REWARDED
//   : 'ca-app-pub-2443134648876784/7994336206';

// export default function MyRewardedAd() {
//   const [rewardedAd, setRewardedAd] = useState<RewardedAd | null>(null);
//   const [loaded, setLoaded] = useState(false);
//   const [rewardEarned, setRewardEarned] = useState(false);

//   useEffect(() => {
//     const ad = RewardedAd.createForAdRequest(adUnitId);
//     setRewardedAd(ad);

//     const loadListener = ad.addAdEventListener(
//       RewardedAdEventType.LOADED,
//       () => {
//         setLoaded(true);
//       }
//     );

//     const rewardListener = ad.addAdEventListener(
//       RewardedAdEventType.EARNED_REWARD,
//       reward => {
//         setRewardEarned(true);
//         console.log('User earned reward:', reward);
//       }
//     );

//     // Load the ad
//     ad.load();

//     return () => {
//       loadListener();
//       rewardListener();
//     };
//   }, []);

//   const showAd = () => {
//     if (rewardedAd && loaded) {
//       rewardedAd.show();
//       setLoaded(false);
//       setRewardEarned(false);
//     }
//   };

//   return (
//     <View>
//       <Button title="Show Rewarded Ad" onPress={showAd} disabled={!loaded} />
//       {rewardEarned && <Text>🎉 Reward earned! Thanks for watching the ad.</Text>}
//     </View>
//   );
// }
