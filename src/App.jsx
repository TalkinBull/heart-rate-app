import { useState, useEffect } from 'react'
import { BluetoothLE } from '@capacitor-community/bluetooth-le'

const HEART_RATE_SERVICE = '180d'
const HEART_RATE_MEASUREMENT = '2a37'

function App() {
  const [isScanning, setIsScanning] = useState(false)
  const [devices, setDevices] = useState([])
  const [connectedDevice, setConnectedDevice] = useState(null)
  const [heartRate, setHeartRate] = useState(null)
  const [status, setStatus] = useState('Tap "Scan" to find your heart rate monitor')

  useEffect(() => {
    BluetoothLE.initialize().catch(console.error)
  }, [])

  const startScan = async () => {
    setIsScanning(true)
    setDevices([])
    setStatus('Scanning for heart rate monitors...')
    setHeartRate(null)

    try {
      await BluetoothLE.requestDevice({
        services: [HEART_RATE_SERVICE],
        allowDuplicates: false
      })

      const discovered = await BluetoothLE.discoverDevices({
        services: [HEART_RATE_SERVICE]
      })

      setDevices(discovered)
      setStatus(discovered.length > 0 
        ? `Found ${discovered.length} device(s). Tap to connect.`
        : 'No heart rate monitors found.')
    } catch (err) {
      if (err.message !== 'User cancelled') {
        setStatus('Scan failed: ' + err.message)
      } else {
        setStatus('Scan cancelled')
      }
    } finally {
      setIsScanning(false)
    }
  }

  const connectDevice = async (device) => {
    setStatus(`Connecting to ${device.name || 'device'}...`)
    
    try {
      await BluetoothLE.connect({ deviceId: device.deviceId })
      setConnectedDevice(device)
      setStatus('Connected! Waiting for heart rate data...')

      // Start notifications for heart rate
      await BluetoothLE.startNotifications({
        deviceId: device.deviceId,
        service: HEART_RATE_SERVICE,
        characteristic: HEART_RATE_MEASUREMENT,
        callback: (result) => {
          const value = new Uint8Array(result.value)
          // Heart rate is in the second byte (first byte is flags)
          const rate = value[1]
          setHeartRate(rate)
          setStatus('Connected and receiving data')
        }
      })
    } catch (err) {
      setStatus('Connection failed: ' + err.message)
    }
  }

  const disconnect = async () => {
    if (connectedDevice) {
      try {
        await BluetoothLE.disconnect({ deviceId: connectedDevice.deviceId })
      } catch {}
    }
    setConnectedDevice(null)
    setHeartRate(null)
    setStatus('Disconnected. Tap "Scan" to find a device.')
  }

  return (
    <div className="container">
      <header>
        <h1>❤️ Heart Rate Monitor</h1>
      </header>

      <main>
        <div className="heart-rate-display">
          {heartRate !== null ? (
            <>
              <div className="rate">{heartRate}</div>
              <div className="unit">BPM</div>
            </>
          ) : (
            <div className="no-data">--</div>
          )}
        </div>

        <p className="status">{status}</p>

        <div className="controls">
          {!connectedDevice ? (
            <button onClick={startScan} disabled={isScanning} className="scan-btn">
              {isScanning ? '🔍 Scanning...' : '🔍 Scan for Devices'}
            </button>
          ) : (
            <button onClick={disconnect} className="disconnect-btn">
              Disconnect
            </button>
          )}
        </div>

        {devices.length > 0 && !connectedDevice && (
          <div className="device-list">
            <h3>Found Devices</h3>
            {devices.map((device) => (
              <button 
                key={device.deviceId} 
                className="device-btn"
                onClick={() => connectDevice(device)}
              >
                📱 {device.name || 'Unknown Device'}
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
