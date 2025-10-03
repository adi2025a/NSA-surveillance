import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Radio, Check, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface RTSPConfigProps {
  onBack: () => void;
  onConnect: (config: { url: string; protocol: string; username: string; password: string }) => void;
}

export function RTSPConfig({ onBack, onConnect }: RTSPConfigProps) {
  const [url, setUrl] = useState('');
  const [protocol, setProtocol] = useState('tcp');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = () => {
    if (!url) return;
    
    setIsConnecting(true);
    setTimeout(() => {
      onConnect({ url, protocol, username, password });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Header */}
      <div className="relative z-10 border-b border-blue-500/20 bg-card/30 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="outline"
              className="border-blue-500/30"
              disabled={isConnecting}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className="text-blue-500 tracking-wider">RTSP STREAM CONFIGURATION</h1>
                <p className="text-muted-foreground">Configure RTSP Network Stream</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-blue-500/20 p-8">
              <div className="flex items-center gap-3 mb-6">
                <Radio className="w-8 h-8 text-blue-500" />
                <h2>RTSP Stream Setup</h2>
              </div>

              <div className="space-y-6">
                {/* RTSP URL Input */}
                <div className="space-y-3">
                  <Label>RTSP Stream URL</Label>
                  <Input
                    type="text"
                    placeholder="rtsp://192.168.1.100:554/stream"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="bg-input-background border-blue-500/30 focus:border-blue-500"
                  />
                  <p className="text-muted-foreground">Enter the RTSP stream URL from your camera or server</p>
                </div>

                {/* Protocol Selection */}
                <div className="space-y-3">
                  <Label>Transport Protocol</Label>
                  <Select value={protocol} onValueChange={setProtocol}>
                    <SelectTrigger className="bg-input-background border-blue-500/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tcp">TCP (Recommended)</SelectItem>
                      <SelectItem value="udp">UDP (Faster)</SelectItem>
                      <SelectItem value="http">HTTP Tunneling</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-muted-foreground">
                    {protocol === 'tcp' && 'TCP provides reliable streaming over networks'}
                    {protocol === 'udp' && 'UDP offers lower latency but may lose packets'}
                    {protocol === 'http' && 'HTTP tunneling works through firewalls'}
                  </p>
                </div>

                {/* Username */}
                <div className="space-y-3">
                  <Label>Username (Optional)</Label>
                  <Input
                    type="text"
                    placeholder="admin"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="bg-input-background border-blue-500/30 focus:border-blue-500"
                  />
                </div>

                {/* Password */}
                <div className="space-y-3">
                  <Label>Password (Optional)</Label>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-input-background border-blue-500/30 focus:border-blue-500"
                  />
                </div>

                {/* Common Examples */}
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg space-y-2">
                  <div className="flex items-center gap-2 text-blue-500 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Common RTSP URL Formats:</span>
                  </div>
                  <p className="text-muted-foreground">rtsp://192.168.1.100:554/stream1</p>
                  <p className="text-muted-foreground">rtsp://admin:password@192.168.1.100:554/live</p>
                  <p className="text-muted-foreground">rtsp://camera.local/h264/main</p>
                </div>

                {/* Connect Button */}
                <Button
                  onClick={handleConnect}
                  disabled={!url || isConnecting}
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
                      Connect Stream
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
