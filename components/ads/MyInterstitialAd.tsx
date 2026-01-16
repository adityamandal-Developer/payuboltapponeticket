// import React, { useEffect } from 'react';
// import {
//   InterstitialAd,
//   AdEventType,
//   TestIds,
// } from 'react-native-google-mobile-ads';

// const adUnitId = __DEV__
//   ? TestIds.INTERSTITIAL
//   : 'ca-app-pub-2443134648876784/3916382010';
// // const adUnitId = TestIds.INTERSTITIAL;

// export default function MyInterstitialAd() {
//   useEffect(() => {
//     const interstitial = InterstitialAd.createForAdRequest(adUnitId);

//     const adEventListener = interstitial.addAdEventListener(
//       AdEventType.LOADED,
//       () => {
//         interstitial.show();
//       }
//     );

//     const errorListener = interstitial.addAdEventListener(
//       AdEventType.ERROR,
//       error => {
//         console.error('Interstitial Ad failed to load:', error);
//       }
//     );

//     interstitial.load();

//     return () => {
//       adEventListener(); // remove LOADED listener
//       errorListener();   // remove ERROR listener
//     };
//   }, []);

//   return null;
// }
