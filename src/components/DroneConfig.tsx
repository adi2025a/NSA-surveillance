import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, Plane, Check, AlertCircle, Radio } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface DroneConfigProps {
  onBack: () => void;
  onConnect: (config: { droneType: string; connectionMethod: string; identifier: string }) => void;
}

export function DroneConfig({ onBack, onConnect }: DroneConfigProps) {
  const [droneType, setDroneType] = useState('');
  const [connectionMethod, setConnectionMethod] = useState('wifi');
  const [identifier, setIdentifier] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setIdentifier('DRONE_' + Math.random().toString(36).substr(2, 8).toUpperCase());
    }, 2000);
  };

  const handleConnect = () => {
    if (!droneType || !identifier) return;
    
    setIsConnecting(true);
    setTimeout(() => {
      onConnect({ droneType, connectionMethod, identifier });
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
                <h1 className="text-blue-500 tracking-wider">DRONE CAMERA CONFIGURATION</h1>
                <p className="text-muted-foreground">Configure Aerial Surveillance</p>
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
                <Plane className="w-8 h-8 text-blue-500" />
                <h2>Drone Camera Setup</h2>
              </div>

              <div className="space-y-6">
                {/* Drone Type Selection */}
                <div className="space-y-3">
                  <Label>Drone Model</Label>
                  <Select value={droneType} onValueChange={setDroneType}>
                    <SelectTrigger className="bg-input-background border-blue-500/30">
                      <SelectValue placeholder="Select your drone model" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dji-mavic">DJI Mavic Series</SelectItem>
                      <SelectItem value="dji-phantom">DJI Phantom Series</SelectItem>
                      <SelectItem value="dji-inspire">DJI Inspire Series</SelectItem>
                      <SelectItem value="parrot-anafi">Parrot Anafi</SelectItem>
                      <SelectItem value="autel-evo">Autel EVO Series</SelectItem>
                      <SelectItem value="custom">Custom/Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Connection Method */}
                <div className="space-y-3">
                  <Label>Connection Method</Label>
                  <Select value={connectionMethod} onValueChange={setConnectionMethod}>
                    <SelectTrigger className="bg-input-background border-blue-500/30">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wifi">Wi-Fi Direct</SelectItem>
                      <SelectItem value="radio">Radio Controller</SelectItem>
                      <SelectItem value="4g">4G/LTE</SelectItem>
                      <SelectItem value="sdk">SDK Integration</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-muted-foreground">
                    {connectionMethod === 'wifi' && 'Connect directly to drone Wi-Fi network'}
                    {connectionMethod === 'radio' && 'Use physical radio controller connection'}
                    {connectionMethod === '4g' && 'Long-range cellular connection'}
                    {connectionMethod === 'sdk' && 'Advanced SDK integration'}
                  </p>
                </div>

                {/* Drone Identifier/Network */}
                <div className="space-y-3">
                  <Label>Drone Identifier / Network Name</Label>
                  <div className="flex gap-2">
                    <Input
                      type="text"
                      placeholder="DRONE_12345678"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="flex-1 bg-input-background border-blue-500/30 focus:border-blue-500"
                    />
                    <Button
                      onClick={handleScan}
                      disabled={isScanning}
                      variant="outline"
                      className="border-blue-500/30"
                    >
                      {isScanning ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 mr-2 border-2 border-blue-500 border-t-transparent rounded-full"
                          />
                          Scanning
                        </>
                      ) : (
                        <>
                          <Radio className="w-4 h-4 mr-2" />
                          Scan
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="text-muted-foreground">Enter the drone's network name or scan for available drones</p>
                </div>

                {/* Connection Info */}
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg space-y-2">
                  <div className="flex items-center gap-2 text-blue-500 mb-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Connection Requirements:</span>
                  </div>
                  <ul className="space-y-1 text-muted-foreground ml-6 list-disc">
                    <li>Ensure drone is powered on</li>
                    <li>Enable camera streaming in drone settings</li>
                    <li>Keep drone within signal range</li>
                    <li>Check battery level before connecting</li>
                  </ul>
                </div>

                {/* Status Indicators */}
                {droneType && identifier && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-3 gap-3"
                  >
                    <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                      <p className="text-muted-foreground">Signal</p>
                      <p className="text-blue-500">Strong</p>
                    </div>
                    <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                      <p className="text-muted-foreground">Battery</p>
                      <p className="text-blue-500">87%</p>
                    </div>
                    <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-center">
                      <p className="text-muted-foreground">Range</p>
                      <p className="text-blue-500">2.4km</p>
                    </div>
                  </motion.div>
                )}

                {/* Connect Button */}
                <Button
                  onClick={handleConnect}
                  disabled={!droneType || !identifier || isConnecting}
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
                      Connect Drone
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
