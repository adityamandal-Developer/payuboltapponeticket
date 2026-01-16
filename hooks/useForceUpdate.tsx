import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { useMutateGetAppVersion } from '../services/apis/appVersion/hooks';
import { GetAppVersionApiResponse } from '../services/apis/appVersion/types';
import ForceUpdatePopup from '../components/common/Popup/ForceUpdatePopup';

const compareVersions = (v1: string, v2: string): number => {
    const a = v1.split('.').map(Number);
    const b = v2.split('.').map(Number);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const x = a[i] || 0;
        const y = b[i] || 0;
        if (x > y) return 1;
        if (x < y) return -1;
    }
    return 0;
};

const useForceUpdate = () => {
    const [hasChecked, setHasChecked] = useState(false);
    const [showUpdatePopup, setShowUpdatePopup] = useState(false);
    const [versionInfo, setVersionInfo] = useState({
        latestVersion: '',
        currentVersion: '',
    });

    const { mutateAsync: getAppVersion, isPending } = useMutateGetAppVersion(
        () => { },
        () => { }
    );

    useEffect(() => {
        const checkVersion = async () => {
            try {
                const platform = Platform.OS;
                const currentVersion = DeviceInfo.getVersion();

                const data: GetAppVersionApiResponse = await getAppVersion({ platform });

                const { versionInfo: { latestVersion, forceUpdate } } = data;

                if (forceUpdate && compareVersions(latestVersion, currentVersion) > 0) {
                    setVersionInfo({
                        latestVersion,
                        currentVersion,
                    });
                    setShowUpdatePopup(true);
                }
            } catch (error) {
                console.error('Failed to fetch app version:', error);
            } finally {
                setHasChecked(true);
            }
        };

        if (!hasChecked && !isPending) {
            checkVersion();
        }
    }, [hasChecked, isPending, getAppVersion]);

    return {
        ForceUpdatePopup: () => (
            <ForceUpdatePopup
                visible={showUpdatePopup}
                latestVersion={versionInfo.latestVersion}
                currentVersion={versionInfo.currentVersion}
            />
        ),
    };
};

export default useForceUpdate;