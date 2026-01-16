// import React, { useEffect } from 'react';
// import {
//   AppOpenAd,
//   AdEventType,
//   TestIds,
// } from 'react-native-google-mobile-ads';

// const adUnitId = __DEV__
//   ? TestIds.APP_OPEN
//   : 'ca-app-pub-2443134648876784/5272059231'; // Replace with your real App Open Ad ID
// // const adUnitId = TestIds.APP_OPEN;

// export default function AppOpenAdComponent() {
//   useEffect(() => {
//     const appOpenAd = AppOpenAd.createForAdRequest(adUnitId, {
//       requestNonPersonalizedAdsOnly: true,
//     });

//     const adEventListener = appOpenAd.addAdEventListener(
//       AdEventType.LOADED,
//       () => {
//         appOpenAd.show();
//       }
//     );

//     const errorListener = appOpenAd.addAdEventListener(
//       AdEventType.ERROR,
//       error => {
//         console.error('App Open Ad failed to load:', error);
//       }
//     );

//     appOpenAd.load();

//     return () => {
//       adEventListener(); // remove LOADED listener
//       errorListener();   // remove ERROR listener
//     };
//   }, []);

//   return null;
// }
