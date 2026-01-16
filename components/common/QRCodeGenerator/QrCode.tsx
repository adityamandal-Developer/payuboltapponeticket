// QrCode.tsx (React Native)
import React, { useMemo, useRef, useEffect, useState } from 'react';
import { Platform } from 'react-native';
import WebView from 'react-native-webview';
import RNFS from 'react-native-fs';

type QRCodeProps = {
  isCancelled: boolean;
  qrCodeToken: string;
  line?: string;
  dynamicBlock: string;
};

const QrCode = ({ isCancelled, qrCodeToken, line, dynamicBlock }: QRCodeProps) => {
  const webRef = useRef<WebView>(null);
  const [isReady, setIsReady] = useState(false);

  const payload = useMemo(
    () => ({ token: qrCodeToken, line: line ?? "", dynamicBlock: dynamicBlock ?? "" }),
    [qrCodeToken, line, dynamicBlock]
  );

  const injectedOnLoad = useMemo(
    () => `
      (function() {
        window.initialParams = {
          token: ${JSON.stringify(qrCodeToken)},
          line: ${JSON.stringify(line ?? "")},
          dynamicBlock: ${JSON.stringify(dynamicBlock ?? "")}
        };
      })();
      true;
    `,
    [qrCodeToken, line, dynamicBlock]
  );

  // Send updates safely (after web is ready)
  const pushToWeb = (p: typeof payload) => {
    const js = `
      (function(){
        if (window.updateFromNative) {
          window.updateFromNative(${JSON.stringify(p)});
        }
      })();
      true;
    `;
    webRef.current?.injectJavaScript(js);
  };

  // On any prop change, push the latest payload (if ready)
  useEffect(() => {
    if (isReady) pushToWeb(payload);
  }, [payload, isReady]);

  const androidUri = 'file:///android_asset/qr/index.html';
  const iosDir = `file://${RNFS.MainBundlePath}/`;
  const iosUri = `${iosDir}index.html`;

  return (
    <WebView
      ref={webRef}
      source={Platform.select({
        android: { uri: androidUri },
        ios: { uri: iosUri, allowingReadAccessToURL: iosDir }
      })}
      originWhitelist={['*']}
      allowFileAccess
      allowFileAccessFromFileURLs
      allowUniversalAccessFromFileURLs
      injectedJavaScriptBeforeContentLoaded={injectedOnLoad}
      onLoadEnd={() => {
        setIsReady(true);
        // push once more at load to cover initial missed injections
        pushToWeb(payload);
      }}
      style={{ flex: 1, opacity: isCancelled ? 0.7 : 1 }}
      scrollEnabled={false}
    />
  );
};

export default QrCode;
