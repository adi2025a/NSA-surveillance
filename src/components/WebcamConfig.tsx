import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import Webcam from 'react-webcam';
import { ArrowLeft, Shield, Video, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface WebcamConfigProps {
  onBack: () => void;
  onConnect: (config: { deviceId: string; resolution: string; stream: MediaStream }) => void; // <- include stream
}

export function WebcamConfig({ onBack, onConnect }: WebcamConfigProps) {
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState('');
  const [resolution, setResolution] = useState('1920x1080');
  const [isConnecting, setIsConnecting] = useState(false);

  const webcamRef = useRef<Webcam>(null);

  // Fetch available video devices
  useEffect(() => {
    navigator.mediaDevices.enumerateDevices().then((deviceInfos) => {
      const videoDevices = deviceInfos.filter(d => d.kind === 'videoinput');
      setDevices(videoDevices);
      if (videoDevices.length > 0) setSelectedDevice(videoDevices[0].deviceId);
    });
  }, []);

  const handleConnect = async () => {
    if (!selectedDevice) return;
    setIsConnecting(true);

    const [width, height] = resolution.split('x').map(Number);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          deviceId: selectedDevice === 'default' ? undefined : selectedDevice,
          width,
          height,
        },
        audio: false,
      });

      onConnect({
        deviceId: selectedDevice,
        resolution,
        stream:stream,
      });
    } catch (err) {
      console.error('Webcam access denied:', err);
      alert('Cannot access webcam. Please check permissions.');
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card className="bg-card/50 backdrop-blur-sm border-blue-500/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-8 h-8 text-blue-500" />
                <h2>Webcam Setup</h2>
              </div>

              <div className="space-y-6">
                {/* Device Selection */}
                <div className="space-y-3">
                  <Label>Select Camera Device</Label>
                  <Select value={selectedDevice} onValueChange={setSelectedDevice}>
                    <SelectTrigger className="bg-input-background border-blue-500/30">
                      <SelectValue placeholder="Choose a camera device" />
                    </SelectTrigger>
                    <SelectContent>
                      {devices.map((device) => (
                        <SelectItem key={device.deviceId} value={device.deviceId}>
                          {device.label || 'Unnamed Camera'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Resolution Selection */}
                <div className="space-y-3">
                  <Label>Resolution</Label>
                  <Select value={resolution} onValueChange={setResolution}>
                    <SelectTrigger className="bg-input-background border-blue-500/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="640x480">640x480 (VGA)</SelectItem>
                      <SelectItem value="1280x720">1280x720 (HD)</SelectItem>
                      <SelectItem value="1920x1080">1920x1080 (Full HD)</SelectItem>
                      <SelectItem value="2560x1440">2560x1440 (2K)</SelectItem>
                      <SelectItem value="3840x2160">3840x2160 (4K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Webcam Preview */}
                {selectedDevice && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <Label>Preview</Label>
                    <div className="aspect-video bg-black/50 rounded-lg border border-blue-500/30 relative overflow-hidden">
                      <Webcam
                        audio={false}
                        ref={webcamRef}
                        videoConstraints={{
                          width: parseInt(resolution.split('x')[0]),
                          height: parseInt(resolution.split('x')[1]),
                          deviceId: selectedDevice === 'default' ? undefined : selectedDevice,
                        }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 bg-black/70 border border-blue-500/30 rounded text-blue-500">
                        {devices.find(d => d.deviceId === selectedDevice)?.label || 'Camera'}
                      </div>
                      <div className="absolute top-3 right-3 px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded text-blue-500">
                        {resolution}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Connect Button */}
                <Button
                  onClick={handleConnect}
                  disabled={!selectedDevice || isConnecting}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50"
                >
                  {isConnecting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full"
                      />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Connect Camera
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
