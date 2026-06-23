import { UpdateAlert } from '@/components';
import { Splash, SPLASH_DURATION_MS } from '@/features/Splash/Splash';
import { ApiMethods } from '@/services/api/ApiMethods';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Linking } from 'react-native';
import DeviceInfo from 'react-native-device-info';

export default function SplashRoute() {
  const router = useRouter();
  const navigatedRef = useRef(false);
  const [updateInfo, setUpdateInfo] = useState<{
    visible: boolean;
    title: string;
    message: string;
    isMandatory: boolean;
    url: string;
  }>({
    visible: false,
    title: '',
    message: 'update available pleas update',
    isMandatory: false,
    url: '',
  });

  const navigateToHome = useCallback(() => {
    if (!navigatedRef.current) {
      navigatedRef.current = true;
      router.replace('/(tabs)/sunnah' as any);
    }
  }, [router]);

  useEffect(() => {
    let checkFinished = false;
    let splashFinished = false;
    let dbFinished = false;

    const checkAllFinished = () => {
      if (checkFinished && splashFinished && dbFinished) {
        navigateToHome();
      }
    };

    // Timer for minimum splash duration
    const splashTimer = setTimeout(() => {
      splashFinished = true;
      checkAllFinished();
    }, SPLASH_DURATION_MS);

    const initDb = async () => {
      try {
        const { DatabaseService } = require('@/services/DatabaseService');
        const { syncService } = require('@/services/sync/SyncService');

        await DatabaseService.init();
        
        // On first launch, wait for at least the first page of Sunnahs to sync
        const lastSync = await DatabaseService.getMeta('sync_sunnahs_p1');
        if (!lastSync) {
          console.log('First launch detected, syncing initial data...');
          await syncService.syncSunnahPage(1);
        }
        
        dbFinished = true;
        checkAllFinished();
      } catch (error) {
        console.error('DB Init failed in splash:', error);
        dbFinished = true;
        checkAllFinished();
      }
    };

    const checkUpdate = async () => {
      try {
        const currentVersion = DeviceInfo.getVersion();

        // 5 second timeout for the API call
        const timeoutPromise = new Promise((resolve) =>
          setTimeout(() => resolve('timeout'), 5000)
        );

        const response: any = await Promise.race([
          ApiMethods.checkForUpdate(currentVersion),
          timeoutPromise
        ]);

        if (response === 'timeout') {
          console.log('Update check timed out');
          checkFinished = true;
          checkAllFinished();
          return;
        }

        if (response?.status && response?.data?.forceUpdate) {
          const { isMandatory, text, url } = response.data;

          setUpdateInfo({
            visible: true,
            title: 'Update Available',
            message: text || 'A new version of this app is available, please update the app',
            isMandatory: !!isMandatory,
            url: url || '',
          });
        } else {
          checkFinished = true;
          checkAllFinished();
        }
      } catch (error) {
        console.log('Update check failed:', error);
        checkFinished = true;
        checkAllFinished();
      }
    };

    initDb();
    checkUpdate();

    return () => clearTimeout(splashTimer);
  }, [navigateToHome]);

  const handleUpdate = () => {
    Linking.openURL(updateInfo.url);
    // If it's mandatory, we keep the alert visible so they can't bypass
    if (!updateInfo.isMandatory) {
      setUpdateInfo(prev => ({ ...prev, visible: false }));
      navigateToHome();
    }
  };

  const handleCancel = () => {
    setUpdateInfo(prev => ({ ...prev, visible: false }));
    navigateToHome();
  };

  return (
    <>
      <Splash />
      <UpdateAlert
        visible={updateInfo.visible}
        title={updateInfo.title}
        message={updateInfo.message}
        isMandatory={updateInfo.isMandatory}
        onUpdate={handleUpdate}
        onCancel={handleCancel}
      />
    </>
  );
}
