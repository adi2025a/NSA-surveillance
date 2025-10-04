import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Wifi, Check, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface IPCameraConfigProps {
  onBack: () => void;
  onConnect: (config: { url: string }) => void; // keep URL only
}

export function IPCameraConfig({ onBack, onConnect }: IPCameraConfigProps) {
  const [url, setUrl] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [testSuccess, setTestSuccess] = useState(false);

  const createStreamFromURL = (url: string): Promise<MediaStream> => {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');
      video.src = url;
      video.crossOrigin = 'anonymous';
      video.autoplay = true;
      video.muted = true;
      video.onloadedmetadata = () => {
        const stream = (video as any).captureStream();
        resolve(stream);
      };
      video.onerror = (e) => reject(e);
    });
  };

  const handleTestConnection = async () => {
  if (!url) return;
  setIsConnecting(true);
  setTestSuccess(false);

  try {
    // Try fetching first few bytes (works for MJPEG/HLS)
    const response = await fetch(url, { method: 'GET', mode: 'no-cors' });
    if (response.ok || response.type === 'opaque') {
      setTestSuccess(true);
    } else {
      throw new Error('Cannot reach camera');
    }
  } catch (err) {
    console.error(err);
    alert('Unable to reach camera URL. Check CORS or URL.');
    setTestSuccess(false);
  } finally {
    setIsConnecting(false);
  }
};

  const handleConnect = () => {
  if (!url) return;
  if (!testSuccess) return alert('Please test connection first.');
  onConnect({ url }); // pass URL directly
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      <div className="relative z-10 border-b border-blue-500/20 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <Button onClick={onBack} variant="outline" className="border-blue-500/30" disabled={isConnecting}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
          <Shield className="w-8 h-8 text-blue-500" />
          <h1 className="text-blue-500 tracking-wider">IP CAMERA CONFIGURATION</h1>
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-16">
        <Card className="bg-card/50 backdrop-blur-sm border-blue-500/20 p-8 max-w-2xl mx-auto">
          <div className="space-y-6">
            <div className="space-y-3">
              <Label>Camera URL (MJPEG / HTTP / HLS)</Label>
              <Input
                type="text"
                placeholder="http://192.168.1.100:8080/video"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="bg-input-background border-blue-500/30 focus:border-blue-500"
              />
            </div>

            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-blue-500 mb-2">
                <AlertCircle className="w-4 h-4" /> Common URL Formats:
              </div>
              <p className="text-muted-foreground">http://192.168.1.100:8080/video (MJPEG)</p>
              <p className="text-muted-foreground">http://camera.local/stream.m3u8 (HLS)</p>
            </div>

            <Button onClick={handleTestConnection} disabled={!url || isConnecting} variant="outline" className="w-full border-blue-500/30">
              {isConnecting ? 'Testing...' : 'Test Connection'}
            </Button>

            {testSuccess && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg flex items-center gap-3">
                <Check className="w-5 h-5 text-blue-500" />
                <span className="text-blue-500">Connection successful!</span>
              </motion.div>
            )}

            <Button onClick={handleConnect} disabled={!url || !testSuccess} className="w-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50">
              Connect Camera
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
