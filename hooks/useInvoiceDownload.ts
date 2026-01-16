import { useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';
import RNFetchBlob from 'react-native-blob-util';
import FileViewer from 'react-native-file-viewer';
import { basePath } from '../services/apiRoutes';

type Options = {
  getAuthToken?: () => Promise<string | null> | string | null;
  filenamePrefix?: string;
  isSignedUrl?: boolean;
};

export function useInvoiceDownload(opts: Options = {}) {
  const { getAuthToken, filenamePrefix = 'Invoice', isSignedUrl = false } = opts;

  const [progress, setProgress] = useState(0); // 0..1
  const [downloading, setDownloading] = useState(false);
  const abortRef = useRef<() => void>();

  const reset = () => {
    setProgress(0);
    setDownloading(false);
    abortRef.current = undefined;
  };
  const downloadAndOpen = useCallback(
    async (id: string, suggestedName?: string) => {
      if (!id) throw new Error('Missing invoice URL');

      const url = `${basePath}/metro/invoice/${id}`;

      setDownloading(true);
      setProgress(0);

      const timestamp = Date.now();
      const base = suggestedName || `${filenamePrefix}-${timestamp}`;
      const { fs, config, android, ios } = RNFetchBlob;
      const ext = 'pdf';

      const token =
        isSignedUrl ? null : typeof getAuthToken === 'function'
          ? await Promise.resolve(getAuthToken())
          : getAuthToken ?? null;

      const isAndroid = Platform.OS === 'android';
      const androidPath = `${fs.dirs.DownloadDir}/${base}.${ext}`;
      const iosPath = `${fs.dirs.DocumentDir}/${base}.${ext}`;

      const cfg = isAndroid
        ? config({
            addAndroidDownloads: {
              useDownloadManager: true,
              notification: true,
              mime: 'application/pdf',
              title: `${base}.pdf`,
              description: 'Downloading invoice',
              mediaScannable: true,
              path: androidPath,
            },
          })
        : config({
            fileCache: true,
            path: iosPath,
          });

      const headers: Record<string, string> = {
        Accept: 'application/pdf',
      };
      if (token && !isSignedUrl) headers.Authorization = `Bearer ${token}`;

      // Start download
      const task = cfg
        .fetch('GET', url, headers)
        .progress({ interval: 250 }, (received, total) => {
          if (total > 0) setProgress(received / total);
        })
        .then(async (res) => {
          try {
            const path = res.path();
            // iOS: open QuickLook / open-in sheet
            if (!isAndroid) {
              // `RNFetchBlob.ios.openDocument` also works; FileViewer is nicer/consistent
              await FileViewer.open(path, { showOpenWithDialog: true });
              return { path, opened: true };
            }

            // Android: the system Download Manager handles the file + notification.
            // Optionally open right away:
            const mime = 'application/pdf';
            await RNFetchBlob.android.actionViewIntent(path ?? androidPath, mime);
            return { path: path ?? androidPath, opened: true };
          } finally {
            reset();
          }
        })
        .catch((err) => {
          reset();
          throw err;
        });

      // allow abort
      abortRef.current = () => {
        try {
        //   RNFetchBlob.cancel(task.taskId);
        } catch {}
        reset();
      };

      return task;
    },
    [filenamePrefix, getAuthToken, isSignedUrl]
  );

  return {
    downloading,
    progress,
    downloadAndOpen
  };
}
