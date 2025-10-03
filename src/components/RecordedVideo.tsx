import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, ArrowLeft, Shield, FileVideo, Target, Play, Search, Download, Brain, AlertCircle, Clock, CheckCircle, X, Zap, Eye, Scan, Database } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { DetectionAlert } from './DetectionAlert';

interface RecordedVideoProps {
  onBack: () => void;
}

interface Detection {
  id: string;
  object: string;
  confidence: number;
  timestamp: string;
  frameNumber: number;
}

const MOCK_OBJECTS = [
  'Person', 'Vehicle', 'Bicycle', 'Backpack', 'Phone', 'Laptop',
  'Face', 'License Plate', 'Weapon', 'Suspicious Activity', 'Crowd',
  'Dog', 'Cat', 'Bird', 'Package', 'Motorcycle', 'Truck', 'Car'
];

export function RecordedVideo({ onBack }: RecordedVideoProps) {
  const [uploadedVideos, setUploadedVideos] = useState<string[]>([]);
  const [targetImages, setTargetImages] = useState<number>(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [detectionCount, setDetectionCount] = useState<number>(0);
  const [isAIDetecting, setIsAIDetecting] = useState(false);
  const [aiDetections, setAiDetections] = useState<Detection[]>([]);
  const [alertVisible, setAlertVisible] = useState(false);
  const [currentAlert, setCurrentAlert] = useState<Detection | null>(null);
  const detectionIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const fileNames = Array.from(files).map(file => file.name);
      setUploadedVideos(prev => [...prev, ...fileNames]);
    }
  };

  const handleTargetUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setTargetImages(targetImages + files.length);
    }
  };

  const startAnalysis = () => {
    setAnalyzing(true);
    setAnalysisProgress(0);
    setDetectionCount(0);
    setAiDetections([]); // Clear previous detections

    // Simulate analysis progress
    const interval = setInterval(() => {
      setAnalysisProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setAnalyzing(false);
          
          // Generate detailed detection results similar to AI detection
          const screeningResults: Detection[] = Array.from({ length: 8 + Math.floor(Math.random() * 15) }, (_, i) => {
            const targetObjects = ['Target Match', 'Partial Match', 'Similar Person', 'Face Match', 'Suspect Identified', 'Person of Interest'];
            const randomObject = Math.random() > 0.6 
              ? targetObjects[Math.floor(Math.random() * targetObjects.length)]
              : MOCK_OBJECTS[Math.floor(Math.random() * MOCK_OBJECTS.length)];
            const confidence = Math.floor(Math.random() * 25 + 75); // 75-99%
            const frameNumber = Math.floor(Math.random() * 15000); // Random frame in 15 min video
            const minutes = Math.floor(frameNumber / 1800); // Assuming 30fps
            const seconds = Math.floor((frameNumber % 1800) / 30);
            
            return {
              id: `screening-${Date.now()}-${i}`,
              object: randomObject,
              confidence,
              timestamp: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
              frameNumber,
            };
          });
          
          setAiDetections(screeningResults);
          setDetectionCount(screeningResults.length);
          
          // Show alert for suspicious objects
          const suspiciousObjects = ['weapon', 'suspicious activity', 'person', 'crowd', 'target match', 'suspect'];
          const suspiciousDetection = screeningResults.find(detection => 
            suspiciousObjects.some(obj => detection.object.toLowerCase().includes(obj.toLowerCase()))
          );
          if (suspiciousDetection) {
            setCurrentAlert(suspiciousDetection);
            setAlertVisible(true);
          }
          
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  const startAIDetection = () => {
    if (uploadedVideos.length === 0) return;
    
    setIsAIDetecting(true);
    setAiDetections([]);
    
    // Simulate backend ML detection - add detections progressively
    detectionIntervalRef.current = setInterval(() => {
      const randomObject = MOCK_OBJECTS[Math.floor(Math.random() * MOCK_OBJECTS.length)];
      const confidence = Math.floor(Math.random() * 30 + 70); // 70-99%
      const frameNumber = Math.floor(Math.random() * 15000); // Random frame in 15 min video
      const minutes = Math.floor(frameNumber / 1800); // Assuming 30fps
      const seconds = Math.floor((frameNumber % 1800) / 30);
      
      const newDetection: Detection = {
        id: `detection-${Date.now()}-${Math.random()}`,
        object: randomObject,
        confidence,
        timestamp: `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`,
        frameNumber,
      };
      
      setAiDetections(prev => [newDetection, ...prev].slice(0, 100)); // Keep last 100
      
      // Show alert for suspicious objects
      const suspiciousObjects = ['weapon', 'suspicious activity', 'person', 'crowd', 'face'];
      if (suspiciousObjects.some(obj => newDetection.object.toLowerCase().includes(obj.toLowerCase()))) {
        setCurrentAlert(newDetection);
        setAlertVisible(true);
      }
    }, Math.random() * 2000 + 1000); // Random interval between 1-3 seconds
  };

  const stopAIDetection = () => {
    setIsAIDetecting(false);
    if (detectionIntervalRef.current) {
      clearInterval(detectionIntervalRef.current);
      detectionIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      if (detectionIntervalRef.current) {
        clearInterval(detectionIntervalRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 dark relative overflow-hidden">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating orbs */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
            }}
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            transition={{
              duration: Math.random() * 30 + 20,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Animated particles */}
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-blue-400/40 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
              opacity: [0.1, 0.8, 0.1],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          />
        ))}
      </div>
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 border-b border-white/10 bg-white/5 backdrop-blur-md"
      >
        <div className="container mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onBack}
                variant="outline"
                className="border-white/20 hover:border-white/40 text-white bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </motion.div>
            
            <div className="text-center">
              <motion.div 
                className="flex items-center justify-center gap-4 mb-2"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                  }}
                  transition={{ 
                    duration: 20, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 blur-lg opacity-30"></div>
                  <Brain className="w-10 h-10 text-white relative z-10" />
                </motion.div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
                  AI/ML-Powered Video Analysis
                </h1>
                <motion.div
                  animate={{ 
                    rotate: [0, -360],
                  }}
                  transition={{ 
                    duration: 15, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="relative"
                >
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 blur-lg opacity-30"></div>
                  <Zap className="w-10 h-10 text-white relative z-10" />
                </motion.div>
              </motion.div>
              <motion.p 
                className="text-blue-200 text-lg"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Upload and analyze recorded surveillance footage with cutting-edge artificial intelligence
              </motion.p>
            </div>
            
            <div className="w-32"></div> {/* Spacer for center alignment */}
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Video Upload Section */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <motion.div
              className="relative group"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/20 backdrop-blur-md relative overflow-hidden group-hover:border-white/30 transition-all duration-300">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 p-8">
                  <motion.div 
                    className="flex items-center gap-3 mb-6"
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <motion.div
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="relative"
                    >
                      <div className="absolute inset-0 rounded-full bg-blue-400/30 blur-md"></div>
                      <FileVideo className="w-8 h-8 text-blue-300 relative z-10" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Video Upload & Analysis</h3>
                      <p className="text-blue-200">Upload surveillance footage for AI-powered analysis</p>
                    </div>
                  </motion.div>

                  {uploadedVideos.length === 0 ? (
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Label
                        htmlFor="video-upload"
                        className="flex flex-col items-center justify-center gap-6 p-16 border-2 border-dashed border-white/20 rounded-xl cursor-pointer hover:border-white/40 transition-all duration-300 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm group"
                      >
                        <motion.div
                          animate={{ 
                            y: [0, -10, 0],
                            scale: [1, 1.05, 1]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="relative"
                        >
                          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                          <Upload className="w-16 h-16 text-white relative z-10 group-hover:text-blue-200 transition-colors duration-300" />
                        </motion.div>
                        
                        <div className="text-center space-y-2">
                          <motion.p 
                            className="text-xl font-semibold text-white"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                          >
                            Drop your video files here or click to browse
                          </motion.p>
                          <motion.p 
                            className="text-blue-200"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                          >
                            Supports MP4, AVI, MOV, MKV formats up to 2GB each
                          </motion.p>
                          
                          <motion.div 
                            className="flex items-center justify-center gap-4 mt-4"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1 }}
                          >
                            <div className="flex items-center gap-2 text-sm text-blue-300">
                              <Scan className="w-4 h-4" />
                              <span>AI Detection</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-purple-300">
                              <Eye className="w-4 h-4" />
                              <span>Object Tracking</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-green-300">
                              <Database className="w-4 h-4" />
                              <span>Analysis Report</span>
                            </div>
                          </motion.div>
                        </div>
                        
                        <Input
                          id="video-upload"
                          type="file"
                          accept="video/*"
                          multiple
                          onChange={handleVideoUpload}
                          className="sr-only"
                        />
                      </Label>
                    </motion.div>
                  ) : (
                    <motion.div 
                      className="space-y-6"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="space-y-4">
                        <h4 className="text-white font-semibold">Uploaded Videos ({uploadedVideos.length})</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {uploadedVideos.map((videoName, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.1 }}
                              className="aspect-video bg-gradient-to-br from-gray-900 to-black rounded-xl border border-white/20 relative overflow-hidden shadow-2xl"
                            >
                              {/* Video preview */}
                              <div className="absolute inset-0 flex items-center justify-center">
                                <motion.div
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.95 }}
                                  className="cursor-pointer"
                                >
                                  <div className="absolute inset-0 rounded-full bg-white/10 blur-xl"></div>
                                  <Play className="w-12 h-12 text-white/80 relative z-10" />
                                </motion.div>
                              </div>
                              
                              {/* Animated scan lines */}
                              <motion.div
                                className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-60"
                                animate={{ 
                                  y: [0, '100%'],
                                  opacity: [0.6, 1, 0.6]
                                }}
                                transition={{ 
                                  duration: 4, 
                                  repeat: Infinity, 
                                  ease: "easeInOut"
                                }}
                              />
                              
                              {/* Video info overlay */}
                              <div className="absolute bottom-4 left-4">
                                <motion.div 
                                  className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg backdrop-blur-md"
                                  initial={{ x: -20, opacity: 0 }}
                                  animate={{ x: 0, opacity: 1 }}
                                  transition={{ delay: 0.3 }}
                                >
                                  <p className="text-white font-medium text-sm">{videoName}</p>
                                  <p className="text-blue-200 text-xs">Ready for analysis</p>
                                </motion.div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-center gap-4">
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Label htmlFor="video-upload-more">
                            <Button
                              variant="outline"
                              className="border-white/20 hover:border-white/40 text-white bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                            >
                              <Upload className="w-4 h-4 mr-2" />
                              Add More Videos
                            </Button>
                            <Input
                              id="video-upload-more"
                              type="file"
                              accept="video/*"
                              multiple
                              onChange={handleVideoUpload}
                              className="sr-only"
                            />
                          </Label>
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            onClick={() => setUploadedVideos([])}
                            variant="outline"
                            className="border-red-400/30 hover:border-red-400/60 text-red-300 hover:text-red-200 bg-red-500/5 hover:bg-red-500/10 backdrop-blur-sm transition-all duration-300"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Clear All
                          </Button>
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </Card>
            </motion.div>

            {/* Analysis Options Grid */}
            <motion.div 
              className="grid md:grid-cols-2 gap-6 mt-8"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {/* Target Detection Card */}
              <motion.div
                className="relative group"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-300/20 backdrop-blur-md relative overflow-hidden group-hover:border-orange-300/40 transition-all duration-300 h-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 p-6">
                    <motion.div 
                      className="flex items-center gap-3 mb-4"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <motion.div
                        animate={{ 
                          rotate: [0, 360],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 4, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="relative"
                      >
                        <div className="absolute inset-0 rounded-full bg-orange-400/30 blur-md"></div>
                        <Target className="w-8 h-8 text-orange-300 relative z-10" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-white">Target Detection</h3>
                        <p className="text-orange-200 text-sm">Advanced identification and tracking</p>
                      </div>
                    </motion.div>

                    <div className="space-y-4">
                      <div className="space-y-2 text-sm text-orange-200">
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-orange-400"
                          />
                          <span>Facial recognition</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                            className="w-1.5 h-1.5 rounded-full bg-red-400"
                          />
                          <span>Weapon detection</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                            className="w-1.5 h-1.5 rounded-full bg-orange-300"
                          />
                          <span>Suspect identification</span>
                        </div>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Label
                          htmlFor="target-upload-recorded"
                          className="flex items-center justify-center gap-3 p-6 border-2 border-dashed border-orange-300/30 rounded-lg cursor-pointer hover:border-orange-300/50 transition-all duration-300 bg-gradient-to-r from-orange-500/5 to-red-500/5 group"
                        >
                          <motion.div
                            animate={{ 
                              rotate: [0, 10, -10, 0]
                            }}
                            transition={{ 
                              duration: 2, 
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <Upload className="w-6 h-6 text-orange-300 group-hover:text-orange-200 transition-colors duration-300" />
                          </motion.div>
                          <span className="text-white font-medium">Upload Target Photos</span>
                          <Input
                            id="target-upload-recorded"
                            type="file"
                            multiple
                            accept="image/*"
                            className="sr-only"
                            onChange={handleTargetUpload}
                          />
                        </Label>
                      </motion.div>

                      {targetImages > 0 && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="p-4 bg-orange-500/10 border border-orange-300/30 rounded-lg"
                        >
                          <p className="text-orange-200 mb-3 font-medium">
                            {targetImages} target image{targetImages > 1 ? 's' : ''} uploaded
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {Array.from({ length: targetImages }).map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-300/30 rounded-lg flex items-center justify-center"
                              >
                                <Target className="w-5 h-5 text-orange-300" />
                              </motion.div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {targetImages > 0 && uploadedVideos.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 space-y-3"
                        >
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button 
                              onClick={startAnalysis}
                              disabled={analyzing}
                              className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white disabled:opacity-50 shadow-lg transition-all duration-300"
                            >
                              <Search className="w-4 h-4 mr-2" />
                              {analyzing ? 'Screening...' : 'Start Screening'}
                            </Button>
                          </motion.div>
                          
                          {analyzing && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className="space-y-2"
                            >
                              <div className="flex items-center justify-between text-sm">
                                <span className="text-orange-200">Target screening progress</span>
                                <span className="text-orange-300 font-medium">{analysisProgress}%</span>
                              </div>
                              <Progress 
                                value={analysisProgress} 
                                className="h-2 bg-orange-500/20" 
                              />
                              <p className="text-orange-200/80 text-xs text-center">
                                Analyzing video for target matches...
                              </p>
                            </motion.div>
                          )}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* AI Model Detection Card */}
              <motion.div
                className="relative group"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-gradient-to-br from-green-500/10 to-teal-500/10 border border-green-300/20 backdrop-blur-md relative overflow-hidden group-hover:border-green-300/40 transition-all duration-300 h-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-teal-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <motion.div 
                        className="flex items-center gap-3"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.8 }}
                      >
                        <motion.div
                          animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 180, 360]
                          }}
                          transition={{ 
                            duration: 3, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="relative"
                        >
                          <div className="absolute inset-0 rounded-full bg-green-400/30 blur-md"></div>
                          <Brain className="w-8 h-8 text-green-300 relative z-10" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold text-white">AI Model Detection</h3>
                          <p className="text-green-200 text-sm">Neural network analysis</p>
                        </div>
                      </motion.div>
                      
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-green-400"
                        />
                        <span className="text-xs text-green-300 font-medium">READY</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="space-y-2 text-sm text-green-200">
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1.5 h-1.5 rounded-full bg-green-400"
                          />
                          <span>Real-time object detection</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                            className="w-1.5 h-1.5 rounded-full bg-teal-400"
                          />
                          <span>Behavioral analysis</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                            className="w-1.5 h-1.5 rounded-full bg-green-300"
                          />
                          <span>Anomaly detection</span>
                        </div>
                      </div>

                      {uploadedVideos.length === 0 && (
                        <div className="p-4 bg-green-500/10 border border-green-300/30 rounded-lg flex items-start gap-3">
                          <AlertCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                          <p className="text-green-200 text-sm">
                            Upload a video file to enable AI-powered detection and analysis
                          </p>
                        </div>
                      )}

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button 
                          onClick={isAIDetecting ? stopAIDetection : startAIDetection}
                          disabled={uploadedVideos.length === 0}
                          className={`w-full ${
                            isAIDetecting 
                              ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700' 
                              : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'
                          } text-white disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition-all duration-300`}
                        >
                          <motion.div
                            animate={isAIDetecting ? { rotate: 360 } : {}}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <Brain className="w-5 h-5 mr-2" />
                          </motion.div>
                          {isAIDetecting ? 'Stop AI Analysis' : 'Start AI Analysis'}
                        </Button>
                      </motion.div>

                      {aiDetections.length > 0 && (
                        <motion.div 
                          className="space-y-3"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          <div className="text-center p-3 bg-green-500/10 border border-green-300/30 rounded-lg">
                            <p className="text-green-300 font-medium">
                              {aiDetections.length} detection{aiDetections.length > 1 ? 's' : ''} found
                            </p>
                          </div>
                          
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <Button
                              variant="outline"
                              className="w-full border-green-300/30 hover:border-green-300/60 text-white bg-green-500/5 hover:bg-green-500/10 backdrop-blur-sm transition-all duration-300"
                            >
                              <Download className="w-4 h-4 mr-2" />
                              Export Analysis Results
                            </Button>
                          </motion.div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Panel - Live AI Detection Results */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="lg:col-span-1"
          >
            <motion.div
              className="relative group"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-300/20 backdrop-blur-md relative overflow-hidden group-hover:border-purple-300/40 transition-all duration-300 h-[calc(100vh-200px)] flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <motion.div 
                      className="flex items-center gap-3"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 1 }}
                    >
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360]
                        }}
                        transition={{ 
                          duration: 4, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="relative"
                      >
                        <div className="absolute inset-0 rounded-full bg-purple-400/30 blur-lg"></div>
                        <Brain className="w-8 h-8 text-purple-300 relative z-10" />
                      </motion.div>
                      <div>
                        <h3 className="text-xl font-bold text-white">Live AI Detections</h3>
                        <p className="text-purple-200 text-sm">Real-time analysis results</p>
                      </div>
                    </motion.div>
                    
                    {isAIDetecting && (
                      <motion.div
                        animate={{ 
                          scale: [1, 1.3, 1],
                          opacity: [0.5, 1, 0.5] 
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-400 to-pink-400"
                      />
                    )}
                  </div>

                  {/* Statistics */}
                  {aiDetections.length > 0 && (
                    <motion.div 
                      className="grid grid-cols-3 gap-3 mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 }}
                    >
                      <div className="p-3 bg-purple-500/10 border border-purple-300/30 rounded-lg text-center">
                        <motion.p 
                          className="text-purple-300 font-bold text-lg"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {aiDetections.length}
                        </motion.p>
                        <p className="text-purple-200 text-xs">Total</p>
                      </div>
                      <div className="p-3 bg-indigo-500/10 border border-indigo-300/30 rounded-lg text-center">
                        <motion.p 
                          className="text-indigo-300 font-bold text-lg"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                        >
                          {aiDetections.length > 0 ? Math.floor(aiDetections.reduce((sum, d) => sum + d.confidence, 0) / aiDetections.length) : 0}%
                        </motion.p>
                        <p className="text-indigo-200 text-xs">Avg Conf.</p>
                      </div>
                      <div className="p-3 bg-pink-500/10 border border-pink-300/30 rounded-lg text-center">
                        <motion.p 
                          className="text-pink-300 font-bold text-lg"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        >
                          {new Set(aiDetections.map(d => d.object)).size}
                        </motion.p>
                        <p className="text-pink-200 text-xs">Types</p>
                      </div>
                    </motion.div>
                  )}

                  {/* Detection Results */}
                  <div className="flex-1 overflow-hidden">
                    {aiDetections.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center border-2 border-dashed border-purple-300/20 rounded-xl h-full">
                        <div className="text-center p-6">
                          <motion.div
                            animate={{ 
                              scale: [1, 1.1, 1],
                              opacity: [0.5, 1, 0.5]
                            }}
                            transition={{ 
                              duration: 3, 
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <Brain className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
                          </motion.div>
                          <p className="text-purple-200 text-lg font-medium mb-2">
                            {isAIDetecting 
                              ? 'AI is analyzing your video...' 
                              : uploadedVideos.length > 0
                              ? 'Start AI detection to see results'
                              : 'Upload a video to begin'}
                          </p>
                          <p className="text-purple-300/70 text-sm">
                            Advanced neural networks will identify objects, people, and anomalies
                          </p>
                        </div>
                      </div>
                    ) : (
                      <ScrollArea className="h-full">
                        <div className="space-y-3 pr-4">
                          {aiDetections.map((detection, index) => (
                            <motion.div
                              key={detection.id}
                              initial={{ opacity: 0, x: 50 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-4 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-300/30 rounded-lg cursor-pointer hover:bg-purple-500/15 transition-all duration-300 group"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1 min-w-0">
                                  <p className="text-purple-200 font-medium truncate group-hover:text-purple-100 transition-colors">
                                    {detection.object}
                                  </p>
                                  <p className="text-purple-300/70 text-sm">
                                    Frame {detection.frameNumber.toLocaleString()}
                                  </p>
                                </div>
                                <Badge 
                                  className={`${
                                    detection.confidence >= 90 
                                      ? 'bg-green-500/20 text-green-300 border-green-400/30' 
                                      : detection.confidence >= 75
                                      ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30'
                                      : 'bg-red-500/20 text-red-300 border-red-400/30'
                                  } border font-medium`}
                                >
                                  {detection.confidence}%
                                </Badge>
                              </div>
                              
                              <div className="flex items-center gap-2 text-purple-300/70 mt-2">
                                <Clock className="w-3 h-3" />
                                <span className="text-xs">
                                  {detection.timestamp}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </ScrollArea>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Detection Alert */}
      <DetectionAlert
        isVisible={alertVisible}
        detection={currentAlert}
        onClose={() => {
          setAlertVisible(false);
          setCurrentAlert(null);
        }}
      />
    </div>
  );
}