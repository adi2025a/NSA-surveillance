import { motion } from 'motion/react';
import { ArrowLeft, Shield, Camera, Wifi, Radio, Plane, MonitorSpeaker, Satellite, Cctv, Drone } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface CameraSelectionProps {
  onBack: () => void;
  onSelectWebcam: () => void;
  onSelectIP: () => void;
  onSelectRTSP: () => void;
  onSelectDrone: () => void;
}

const cameraTypes = [
  {
    id: 'webcam',
    title: 'Webcam',
    description: 'Built-in or USB camera',
    icon: Camera,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-500/10',
    borderColor: 'border-blue-500/30',
    hoverColor: 'hover:border-blue-500/60',
    features: ['Plug & Play', 'Local Access', 'High Quality']
  },
  {
    id: 'ip',
    title: 'IP Camera',
    description: 'Network surveillance camera',
    icon: Cctv,
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
    hoverColor: 'hover:border-purple-500/60',
    features: ['Remote Access', 'HD Resolution', 'Night Vision']
  },
  {
    id: 'rtsp',
    title: 'RTSP Stream',
    description: 'Real-time streaming protocol',
    icon: Radio,
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    hoverColor: 'hover:border-green-500/60',
    features: ['Live Streaming', 'Low Latency', 'Multiple Formats']
  },
  {
    id: 'drone',
    title: 'Drone Camera',
    description: 'Aerial surveillance system',
    icon: Drone,
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-500/10',
    borderColor: 'border-orange-500/30',
    hoverColor: 'hover:border-orange-500/60',
    features: ['Aerial View', 'GPS Tracking', 'Mobile Control']
  }
];

export function CameraSelection({ 
  onBack, 
  onSelectWebcam, 
  onSelectIP, 
  onSelectRTSP, 
  onSelectDrone 
}: CameraSelectionProps) {
  const handleSelection = (type: string) => {
    switch (type) {
      case 'webcam':
        onSelectWebcam();
        break;
      case 'ip':
        onSelectIP();
        break;
      case 'rtsp':
        onSelectRTSP();
        break;
      case 'drone':
        onSelectDrone();
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-500/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>

      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 border-b border-blue-400/30 bg-white/10 backdrop-blur-sm"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onBack}
                variant="outline"
                className="border-blue-400/30 hover:border-blue-400/60 text-white"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </motion.div>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 8, 
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Shield className="w-8 h-8 text-blue-300" />
              </motion.div>
              <div>
                <motion.h1 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-white text-2xl font-bold tracking-wider"
                >
                  CAMERA SELECTION
                </motion.h1>
                <motion.p 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-blue-200"
                >
                  Choose your surveillance source
                </motion.p>
              </div>
            </div>
          </div>

          {/* Status indicator */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{ 
                opacity: [0.5, 1, 0.5],
                scale: [1, 1.2, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-blue-500"
            />
            <span className="text-blue-300 text-xs">SYSTEM READY</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-12">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-white text-xl mb-4">Select Camera Type</h2>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Choose the type of camera source you want to add to your surveillance network. 
            Each option provides different capabilities for your security monitoring needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {cameraTypes.map((camera, index) => {
            const IconComponent = camera.icon;
            return (
              <motion.div
                key={camera.id}
                initial={{ y: 50, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ 
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 400 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <Card 
                  className={`${camera.bgColor} backdrop-blur-sm border ${camera.borderColor} ${camera.hoverColor} p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 group`}
                  onClick={() => handleSelection(camera.id)}
                >
                  {/* Icon with gradient background */}
                  <div className="relative mb-6">
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${camera.color} p-0.5 mx-auto`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="w-full h-full rounded-full bg-card flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-blue-500 group-hover:text-blue-400 transition-colors" />
                      </div>
                    </motion.div>
                    
                    {/* Pulse effect */}
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-br ${camera.color} opacity-20`}
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0, 0.2]
                      }}
                      transition={{ 
                        duration: 3,
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                    />
                  </div>

                  <div className="text-center mb-4">
                    <h3 className="text-white mb-2 group-hover:text-blue-200 transition-colors">
                      {camera.title}
                    </h3>
                    <p className="text-blue-200">
                      {camera.description}
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    {camera.features.map((feature, featureIndex) => (
                      <motion.div
                        key={feature}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ 
                          delay: 0.8 + index * 0.1 + featureIndex * 0.05 
                        }}
                        className="flex items-center gap-2 text-blue-200"
                      >
                        <motion.div
                          className="w-1.5 h-1.5 rounded-full bg-blue-500"
                          animate={{ 
                            scale: [1, 1.3, 1],
                            opacity: [0.7, 1, 0.7]
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            delay: featureIndex * 0.3
                          }}
                        />
                        <span className="text-xs">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Connect button */}
                  <motion.div
                    className="mt-6"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                      Connect {camera.title}
                    </Button>
                  </motion.div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Help section */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 text-center"
        >
          <Card className="bg-white/10 backdrop-blur-sm border-blue-400/30 p-8 max-w-2xl mx-auto">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="mb-4"
            >
              <MonitorSpeaker className="w-12 h-12 text-blue-300 mx-auto" />
            </motion.div>
            <h3 className="text-white mb-2">Need Help?</h3>
            <p className="text-blue-200 mb-4">
              Not sure which camera type to choose? Each option supports different use cases and hardware configurations.
            </p>
            <Button variant="outline" className="border-blue-400/30 hover:border-blue-400/60 text-white">
              View Documentation
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}