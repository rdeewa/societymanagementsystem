import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.society.apachi',
  appName: 'society',
  webDir: 'build',
  plugins: {
    StatusBar: {
      overlay: false,     
      style: 'DARK',
      backgroundColor: '#ffffff'
    }
  }
};

export default config;
