import { motion, AnimatePresence } from 'motion/react';
import { AlertTriangle, X, Eye, Target, Clock } from 'lucide-react';
import { Button } from './ui/button';

interface DetectionAlertProps {
  isVisible: boolean;
  detection: {
    object: string;
    confidence: number;
    cameraName: string;
    timestamp: Date | string;
  } | null;
  onClose: () => void;
}

export function DetectionAlert({ isVisible, detection, onClose }: DetectionAlertProps) {
  if (!detection) return null;

  const getAlertColor = (object: string) => {
    const highThreatObjects = ['weapon', 'suspicious activity', 'crowd'];
    const mediumThreatObjects = ['person', 'vehicle', 'backpack'];
    
    if (highThreatObjects.some(threat => object.toLowerCase().includes(threat))) {
      return {
        bg: 'bg-red-500/90',
        border: 'border-red-400',
        text: 'text-red-100',
        icon: 'text-red-200'
      };
    } else if (mediumThreatObjects.some(threat => object.toLowerCase().includes(threat))) {
      return {
        bg: 'bg-yellow-500/90',
        border: 'border-yellow-400',
        text: 'text-yellow-100',
        icon: 'text-yellow-200'
      };
    }
    
    return {
      bg: 'bg-blue-500/90',
      border: 'border-blue-400',
      text: 'text-blue-100',
      icon: 'text-blue-200'
    };
  };

  const alertStyle = getAlertColor(detection.object);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          {/* Alert Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          >
            <div className={`${alertStyle.bg} backdrop-blur-sm border-2 ${alertStyle.border} rounded-xl p-6 shadow-2xl max-w-md w-full mx-4`}>
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 0.5, repeat: 3 }}
                    className={`p-2 rounded-full bg-white/20`}
                  >
                    <AlertTriangle className={`w-6 h-6 ${alertStyle.icon}`} />
                  </motion.div>
                  <div>
                    <h3 className={`${alertStyle.text} font-bold text-lg`}>
                      DETECTION ALERT
                    </h3>
                    <p className={`${alertStyle.icon} text-sm`}>
                      Anomaly Detected
                    </p>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className={`p-1 rounded-full hover:bg-white/20 ${alertStyle.icon}`}
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>

              {/* Detection Details */}
              <div className="space-y-4">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-3 p-3 bg-white/10 rounded-lg"
                >
                  <Target className={`w-5 h-5 ${alertStyle.icon}`} />
                  <div>
                    <p className={`${alertStyle.text} font-semibold`}>Object Detected</p>
                    <p className={`${alertStyle.icon} text-lg`}>{detection.object}</p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3 p-3 bg-white/10 rounded-lg"
                >
                  <Eye className={`w-5 h-5 ${alertStyle.icon}`} />
                  <div>
                    <p className={`${alertStyle.text} font-semibold`}>Camera Source</p>
                    <p className={`${alertStyle.icon}`}>{detection.cameraName}</p>
                  </div>
                </motion.div>

                <div className="grid grid-cols-2 gap-3">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="p-3 bg-white/10 rounded-lg"
                  >
                    <p className={`${alertStyle.text} font-semibold text-sm`}>Confidence</p>
                    <p className={`${alertStyle.icon} text-xl font-bold`}>{detection.confidence}%</p>
                  </motion.div>

                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="p-3 bg-white/10 rounded-lg"
                  >
                    <p className={`${alertStyle.text} font-semibold text-sm flex items-center gap-1`}>
                      <Clock className="w-3 h-3" />
                      Time
                    </p>
                    <p className={`${alertStyle.icon} text-sm`}>
                      {detection.timestamp instanceof Date 
                        ? detection.timestamp.toLocaleTimeString()
                        : detection.timestamp}
                    </p>
                  </motion.div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Button
                    onClick={onClose}
                    className="w-full bg-white/20 hover:bg-white/30 text-white border-0"
                  >
                    Acknowledge
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1"
                >
                  <Button
                    onClick={onClose}
                    className="w-full bg-white text-gray-900 hover:bg-gray-100"
                  >
                    View Details
                  </Button>
                </motion.div>
              </div>

              {/* Pulsing indicator */}
              <motion.div
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`absolute -top-2 -right-2 w-4 h-4 rounded-full ${alertStyle.bg} border-2 ${alertStyle.border}`}
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}