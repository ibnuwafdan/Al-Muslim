import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.almuslim.app',
  appName: 'Al-Muslim',
  webDir: 'dist',
  plugins: {
    LocalNotifications: {
      iconColor: '#0F766E',
      sound: 'adzan_makkah.mp3',
    },
  },
};

export default config;
