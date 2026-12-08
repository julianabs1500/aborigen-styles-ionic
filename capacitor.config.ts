import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.aborigenstyles',
  appName: 'Aborigen',
  webDir: 'www',
  bundledWebRuntime: false,

  plugins: {
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"],
    },
  },
};

export default config;