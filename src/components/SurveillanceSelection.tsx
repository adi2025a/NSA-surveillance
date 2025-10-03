import { motion } from 'motion/react';
import { Users, Target, Drone, Camera, Shield, Eye, Crosshair, Video } from 'lucide-react';
import { Button } from './ui/button';

interface SurveillanceSelectionProps {
  onSelectCategory: (category: string) => void;
}

export function SurveillanceSelection({ onSelectCategory }: SurveillanceSelectionProps) {
  const categories = [
    {
      id: 'general-screening',
      title: 'General Screening',
      description: 'Comprehensive surveillance for general security monitoring and crowd analysis',
      icon: Users,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
      features: [
        { icon: Eye, text: 'Person detection & tracking' },
        { icon: Users, text: 'Crowd behavior analysis' },
        { icon: Shield, text: 'General area monitoring' }
      ],
      buttonColor: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      id: 'target-finding',
      title: 'Target Finding',
      description: 'Advanced identification and tracking of specific individuals or objects',
      icon: Target,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
      features: [
        { icon: Eye, text: 'Facial recognition' },
        { icon: Crosshair, text: 'Weapon detection' },
        { icon: Target, text: 'Suspect identification' }
      ],
      buttonColor: 'bg-red-500 hover:bg-red-600'
    },
    {
      id: 'drone-robot-cams',
      title: 'Drone / Robot Cams',
      description: 'Mobile surveillance units for dynamic area coverage and patrol monitoring',
      icon: Drone,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
      features: [
        { icon: Drone, text: 'Aerial surveillance' },
        { icon: Shield, text: 'Mobile patrol units' },
        { icon: Target, text: 'Perimeter monitoring' }
      ],
      buttonColor: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'webcam-screening',
      title: 'Webcam Screening',
      description: 'Direct webcam access for real-time personal device surveillance and monitoring',
      icon: Camera,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
      features: [
        { icon: Video, text: 'Live webcam feed' },
        { icon: Eye, text: 'Target identification' },
        { icon: Shield, text: 'Real-time analysis' }
      ],
      buttonColor: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 40 }).map((_, i) => (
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
      
      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 border-2 border-blue-300/50 rounded-full"
              />
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-white">
              AI/ML-Powered Video Analysis System
            </h1>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-blue-200 text-lg max-w-4xl mx-auto"
          >
            Select a surveillance category to begin automated video analysis and threat detection with 
            cutting-edge artificial intelligence
          </motion.p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className={`${category.bgColor} backdrop-blur-sm border ${category.borderColor} rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 group min-h-[480px] flex flex-col`}
              >
                {/* Icon */}
                <div className="text-center mb-6">
                  <motion.div
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${category.color} p-0.5 mx-auto`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-3 text-center">
                    {category.title}
                  </h3>
                  <p className="text-blue-200 text-center mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-6 flex-1">
                    {category.features.map((feature, featureIndex) => {
                      const FeatureIcon = feature.icon;
                      return (
                        <motion.div
                          key={feature.text}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ 
                            delay: 1 + index * 0.1 + featureIndex * 0.05 
                          }}
                          className="flex items-center gap-3 text-blue-200"
                        >
                          <motion.div
                            animate={{ 
                              scale: [1, 1.2, 1],
                              opacity: [0.7, 1, 0.7]
                            }}
                            transition={{ 
                              duration: 2,
                              repeat: Infinity,
                              delay: featureIndex * 0.3
                            }}
                            className="w-5 h-5 flex items-center justify-center"
                          >
                            <FeatureIcon className="w-4 h-4" />
                          </motion.div>
                          <span className="text-sm">{feature.text}</span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Select Button */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={() => onSelectCategory(category.id)}
                      className={`w-full ${category.buttonColor} text-white font-semibold py-3 rounded-lg transition-all duration-300`}
                    >
                      Select {category.title}
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}