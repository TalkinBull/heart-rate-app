import { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.talkinbull.heartratemonitor',
  appName: 'Heart Rate Monitor',
  webDir: 'dist',
  plugins: {
    BluetoothLe: {
      // BLE permissions are requested at runtime
    }
  },
  ios: {
    contentAvailability: 'all'
  }
}

export default config
