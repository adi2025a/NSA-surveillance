import { motion } from 'motion/react';
import { Video, FileVideo, Shield, LogOut, Activity, Eye, Radar, Satellite, Lock } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface DashboardProps {
  onNavigateToLiveCamera: () => void;
  onNavigateToRecorded: () => void;
  onLogout: () => void;
}

export function Dashboard({ onNavigateToLiveCamera, onNavigateToRecorded, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            transition={{
              duration: Math.random() * 20 + 15,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30" />
      
      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 border-b border-blue-400/30 bg-white/10 backdrop-blur-sm"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 12, 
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
                NSG SURVEILLANCE
              </motion.h1>
              <motion.p 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-blue-200"
              >
                Control Center
              </motion.p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2"
            >
              <motion.div
                animate={{ 
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.3, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-blue-500"
              />
              <span className="text-blue-200">System Active</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onLogout}
                variant="outline"
                className="border-red-500/30 text-red-500 hover:bg-red-500/10"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4">Select Operation Mode</h2>
          <p className="text-muted-foreground">Choose a surveillance operation to continue</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Live Camera Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card
              onClick={onNavigateToLiveCamera}
              className="p-8 bg-white/10 backdrop-blur-sm border-blue-400/30 hover:border-blue-400/60 transition-all cursor-pointer h-full hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(59, 130, 246, 0.2)',
                      '0 0 40px rgba(59, 130, 246, 0.4)',
                      '0 0 20px rgba(59, 130, 246, 0.2)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center"
                >
                  <Video className="w-10 h-10 text-blue-300" />
                </motion.div>
                <div>
                  <h3 className="mb-2 text-white">Live Camera</h3>
                  <p className="text-blue-200 mb-6">
                    Access real-time video feeds from multiple surveillance sources
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    Webcam
                  </span>
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    IP Camera
                  </span>
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    RTSP
                  </span>
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    Drone
                  </span>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white relative overflow-hidden group">
                    <span className="relative z-10 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      START LIVE MONITORING
                    </span>
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Recorded Video Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card
              onClick={onNavigateToRecorded}
              className="p-8 bg-white/10 backdrop-blur-sm border-blue-400/30 hover:border-blue-400/60 transition-all cursor-pointer h-full hover:shadow-lg hover:shadow-blue-500/20"
            >
              <div className="flex flex-col items-center text-center space-y-4">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      '0 0 20px rgba(59, 130, 246, 0.2)',
                      '0 0 40px rgba(59, 130, 246, 0.4)',
                      '0 0 20px rgba(59, 130, 246, 0.2)',
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  className="w-20 h-20 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center"
                >
                  <FileVideo className="w-10 h-10 text-blue-300" />
                </motion.div>
                <div>
                  <h3 className="mb-2 text-white">Detect Recording</h3>
                  <p className="text-blue-200 mb-6">
                    Upload and analyze recorded footage with target detection
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    Upload Video
                  </span>
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    AI Detection
                  </span>
                  <span className="px-3 py-1 bg-blue-400/20 border border-blue-400/40 rounded-full text-blue-300">
                    Analysis
                  </span>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full"
                >
                  <Button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white relative overflow-hidden group">
                    <span className="relative z-10 flex items-center gap-2">
                      <Radar className="w-4 h-4" />
                      ANALYZE RECORDINGS
                    </span>
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Status Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <Card className="p-6 bg-white/10 backdrop-blur-sm border-blue-400/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-blue-300" />
                <span className="text-white">System Status</span>
              </div>
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <p className="text-blue-200">Active Feeds</p>
                  <p className="text-blue-300">8</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-200">Detections</p>
                  <p className="text-blue-300">142</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-200">Storage</p>
                  <p className="text-blue-300">2.4TB</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
