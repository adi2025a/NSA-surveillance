// import { motion, AnimatePresence } from "motion/react";
// import {
//   Video,
//   Wifi,
//   Radio,
//   Plane,
//   Upload,
//   ArrowLeft,
//   Shield,
//   Camera,
//   Target,
//   Brain,
//   AlertCircle,
//   Plus,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { Button } from "./ui/button";
// import { Input } from "./ui/input";
// import { Label } from "./ui/label";
// import { ScrollArea } from "./ui/scroll-area";
// import { Badge } from "./ui/badge";
// import { DetectionAlert } from "./DetectionAlert";
// import { useState, useEffect, useRef, useCallback } from "react";
// import Hls from "hls.js";
// import { SignalingClient } from "../utils/signaling";
// import { initWebRTCStream } from "../utils/webrtc";

// interface IPHLSPlayerProps {
//   url: string;
// }
// function IPHLSPlayer({ url }: IPHLSPlayerProps) {
//   const videoRef = useRef<HTMLVideoElement | null>(null);

//   useEffect(() => {
//     const el = videoRef.current;
//     if (!el) return;

//     if (Hls.isSupported()) {
//       const hls = new Hls();
//       hls.loadSource(url);
//       hls.attachMedia(el);
//       hls.on(Hls.Events.MANIFEST_PARSED, () => {
//         el.play().catch(() => {});
//       });
//       return () => hls.destroy();
//     }

//     if (el.canPlayType("application/vnd.apple.mpegurl")) {
//       el.src = url;
//       el.play().catch(() => {});
//     }
//   }, [url]);

//   return (
//     <video ref={videoRef} controls autoPlay className="w-full h-full object-cover" />
//   );
// }

// type CameraType = "webcam" | "ip" | "rtsp" | "drone";
// interface CameraConfig {
//   url?: string;
//   [key: string]: any;
// }
// interface CameraFeed {
//   id: string;
//   type: CameraType;
//   name: string;
//   config?: CameraConfig;
//   stream?: MediaStream;
// }

// interface LiveCameraProps {
//   onBack: () => void;
//   cameraFeeds: CameraFeed[];
//   onAddCamera: () => void;
// }

// interface Detection {
//   id: string;
//   object: string;
//   confidence: number;
//   timestamp: Date;
//   cameraId: string;
//   cameraName: string;
// }

// const MOCK_OBJECTS = [
//   "Person",
//   "Vehicle",
//   "Bicycle",
//   "Backpack",
//   "Phone",
//   "Laptop",
//   "Face",
//   "License Plate",
//   "Weapon",
//   "Suspicious Activity",
//   "Crowd",
//   "Dog",
//   "Cat",
//   "Bird",
//   "Package",
//   "Motorcycle",
//   "Truck",
//   "Car",
// ];

// export function LiveCamera({ onBack, cameraFeeds, onAddCamera }: LiveCameraProps) {
//   const [targetImages, setTargetImages] = useState<number>(0);
//   const [isDetecting, setIsDetecting] = useState(false);
//   const [detections, setDetections] = useState<Detection[]>([]);
//   const [recentDetectionCameraId, setRecentDetectionCameraId] = useState<string | null>(null);
//   const [sidebarOpen, setSidebarOpen] = useState(true);
//   const [isTargetSearchActive, setIsTargetSearchActive] = useState(false);
//   const [alertVisible, setAlertVisible] = useState(false);
//   const [currentAlert, setCurrentAlert] = useState<Detection | null>(null);
//   const [showResults, setShowResults] = useState(false);

//   const detectionIntervalRef = useRef<number | null>(null);
//   const signalingRef = useRef<SignalingClient | null>(null);
//   const peerConnectionsRef = useRef<Record<string, RTCPeerConnection>>({});

//   const handleTargetUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (files && files.length > 0) {
//       setTargetImages((n) => n + files.length);
//     }
//   }, []);

//   const randomFrom = useCallback(<T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)], []);

//   const startAIDetection = useCallback(() => {
//     if (cameraFeeds.length === 0) return;
//     setIsDetecting(true);

//     const interval = window.setInterval(() => {
//       if (cameraFeeds.length === 0) return;

//       const randomCamera = randomFrom(cameraFeeds);
//       const randomObject = randomFrom(MOCK_OBJECTS);
//       const confidence = Math.floor(Math.random() * 30 + 70); // 70-99%

//       const newDetection: Detection = {
//         id: `detection-${Date.now()}-${Math.random()}`,
//         object: randomObject,
//         confidence,
//         timestamp: new Date(),
//         cameraId: randomCamera.id,
//         cameraName: randomCamera.name,
//       };

//       setDetections((prev) => [newDetection, ...prev].slice(0, 50));
//       setRecentDetectionCameraId(randomCamera.id);
//       window.setTimeout(() => setRecentDetectionCameraId(null), 500);

//       const suspiciousObjects = ["weapon", "suspicious activity", "person", "crowd"];
//       if (suspiciousObjects.some((s) => randomObject.toLowerCase().includes(s))) {
//         setCurrentAlert(newDetection);
//         setAlertVisible(true);
//       }
//     }, Math.random() * 2000 + 2000); // 2-4s

//     detectionIntervalRef.current = interval;
//   }, [cameraFeeds, randomFrom]);

//   const stopAIDetection = useCallback(() => {
//     setIsDetecting(false);
//     if (detectionIntervalRef.current !== null) {
//       clearInterval(detectionIntervalRef.current);
//       detectionIntervalRef.current = null;
//     }
//   }, []);

//   const startTargetSearch = useCallback(() => {
//     if (targetImages === 0) return;
//     setIsTargetSearchActive(true);
//     setShowResults(true);

//     setTimeout(() => {
//       setIsTargetSearchActive(false);
//       const searchResults: Detection[] = Array.from(
//         { length: 3 + Math.floor(Math.random() * 5) },
//         (_, i) => {
//           const randomCamera = cameraFeeds.length ? randomFrom(cameraFeeds) : undefined;
//           const searchObjects = ["Target Match", "Partial Match", "Similar Person", "Face Match"];
//           const randomObject = randomFrom(searchObjects);
//           const confidence = Math.floor(Math.random() * 25 + 75);
//           return {
//             id: `search-${Date.now()}-${i}`,
//             object: randomObject,
//             confidence,
//             timestamp: new Date(),
//             cameraId: randomCamera?.id ?? "unknown",
//             cameraName: randomCamera?.name ?? "Unknown Camera",
//           };
//         }
//       );
//       setDetections((prev) => [...searchResults, ...prev].slice(0, 50));
//     }, 3000);
//   }, [cameraFeeds, randomFrom, targetImages]);

//   const showLiveResults = useCallback(() => {
//     setShowResults(true);
//     const liveResults: Detection[] = Array.from(
//       { length: 5 + Math.floor(Math.random() * 10) },
//       (_, i) => {
//         const randomCamera = cameraFeeds.length ? randomFrom(cameraFeeds) : undefined;
//         const randomObject = randomFrom(MOCK_OBJECTS);
//         const confidence = Math.floor(Math.random() * 30 + 70);
//         return {
//           id: `live-${Date.now()}-${i}`,
//           object: randomObject,
//           confidence,
//           timestamp: new Date(),
//           cameraId: randomCamera?.id ?? "unknown",
//           cameraName: randomCamera?.name ?? "Unknown Camera",
//         };
//       }
//     );
//     setDetections((prev) => [...liveResults, ...prev].slice(0, 50));
//   }, [cameraFeeds, randomFrom]);

//   // Initialize WebRTC streams for provided feeds (client-side)
//   useEffect(() => {
//     const signalingUrl = "ws://localhost:4000/ws";
//     cameraFeeds.forEach((feed) => {
//       if (feed.stream) initWebRTCStream(feed, signalingUrl);
//     });
//   }, [cameraFeeds]);

//   // Setup signaling client and handlers
//   useEffect(() => {
//     const signaling = new SignalingClient("ws://localhost:4000");
//     signalingRef.current = signaling;

//     signaling.on("ice", async (data: any) => {
//       const pc = peerConnectionsRef.current[data.cameraId];
//       if (pc && data.candidate) {
//         try {
//           await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
//         } catch {}
//       }
//     });

//     signaling.on("answer", async (data: any) => {
//       const pc = peerConnectionsRef.current[data.cameraId];
//       if (pc && data.sdp) {
//         try {
//           await pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
//         } catch {}
//       }
//     });

//     return () => {
//       // cleanup signaling and peer connections
//       try {
//         signaling.close?.();
//       } catch {}
//       Object.values(peerConnectionsRef.current).forEach((pc) => {
//         try {
//           pc.getSenders().forEach((s) => s.track?.stop());
//           pc.close();
//         } catch {}
//       });
//       peerConnectionsRef.current = {};
//       signalingRef.current = null;
//     };
//   }, []);

//   const connectCameraToBackend = useCallback(
//     async (camera: CameraFeed) => {
//       const signaling = signalingRef.current;
//       if (!camera.stream || !signaling) return;

//       const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.l.google.com:19302" }] });
//       camera.stream.getTracks().forEach((track) => pc.addTrack(track, camera.stream!));

//       pc.onicecandidate = (event) => {
//         if (event.candidate) {
//           signaling.send("ice", { cameraId: camera.id, candidate: event.candidate });
//         }
//       };

//       peerConnectionsRef.current[camera.id] = pc;

//       try {
//         const offer = await pc.createOffer();
//         await pc.setLocalDescription(offer);
//         signaling.send("offer", { cameraId: camera.id, sdp: pc.localDescription });
//       } catch {}
//     },
//     []
//   );

//   // Auto-connect cameras to backend when feeds change
//   useEffect(() => {
//     cameraFeeds.forEach((camera) => {
//       if (!peerConnectionsRef.current[camera.id]) connectCameraToBackend(camera);
//     });
//   }, [cameraFeeds, connectCameraToBackend]);

//   // Stop detection when no cameras present
//   useEffect(() => {
//     if (cameraFeeds.length === 0 && isDetecting) stopAIDetection();
//   }, [cameraFeeds.length, isDetecting, stopAIDetection]);

//   // cleanup interval on unmount
//   useEffect(() => {
//     return () => {
//       if (detectionIntervalRef.current !== null) {
//         clearInterval(detectionIntervalRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
//       {/* Animated background particles */}
//       <div className="absolute inset-0 overflow-hidden">
//         {Array.from({ length: 30 }).map((_, i) => (
//           <motion.div
//             key={i}
//             className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
//             initial={{
//               x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
//               y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
//             }}
//             animate={{
//               x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
//               y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
//             }}
//             transition={{ duration: Math.random() * 20 + 15, repeat: Infinity, repeatType: "reverse" }}
//           />
//         ))}
//       </div>

//       <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30" />

//       <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="relative z-10 border-b border-blue-400/30 bg-white/10 backdrop-blur-sm">
//         <div className="container mx-auto px-6 py-4 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <Button onClick={onBack} variant="outline" className="border-blue-400/30 hover:border-blue-400/60 text-white">
//                 <ArrowLeft className="w-4 h-4 mr-2" />
//                 Back
//               </Button>
//             </motion.div>
//             <div className="flex items-center gap-3">
//               <motion.div animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>
//                 <Shield className="w-8 h-8 text-blue-300" />
//               </motion.div>
//               <div>
//                 <h1 className="text-white text-2xl font-bold tracking-wider">LIVE CAMERA MONITORING</h1>
//                 <p className="text-blue-200">Real-time Surveillance Feed</p>
//               </div>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="flex items-center gap-2">
//               <div className="w-2 h-2 rounded-full bg-red-500" />
//               <span className="text-red-400">RECORDING</span>
//             </motion.div>

//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//               <Button onClick={() => setSidebarOpen((s) => !s)} variant="outline" size="icon" className="border-blue-400/30 hover:border-blue-400/60 text-white">
//                 {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
//               </Button>
//             </motion.div>
//           </div>
//         </div>
//       </motion.div>

//       <div className="relative z-10 flex h-[calc(100vh-80px)]">
//         <AnimatePresence>
//           {sidebarOpen && (
//             <motion.div initial={{ x: -400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -400, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="w-96 bg-white/10 backdrop-blur-sm border-r border-blue-400/30 overflow-y-auto">
//               <div className="p-6 space-y-6">
//                 {/* Camera Sources */}
//                 <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="text-white font-semibold flex items-center gap-2">
//                       <Camera className="w-5 h-5 text-blue-300" />
//                       Camera Sources ({cameraFeeds.length})
//                     </h3>
//                   </div>

//                   {cameraFeeds.length === 0 ? (
//                     <div className="text-center py-8 border-2 border-dashed border-blue-400/30 rounded-lg">
//                       <Camera className="w-12 h-12 text-blue-400/50 mx-auto mb-3" />
//                       <p className="text-blue-200 mb-4">No cameras connected</p>
//                       <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                         <Button onClick={onAddCamera} className="bg-blue-500 hover:bg-blue-600 text-white">
//                           <Plus className="w-4 h-4 mr-2" />
//                           Add Camera
//                         </Button>
//                       </motion.div>
//                     </div>
//                   ) : (
//                     <div className="space-y-3">
//                       {cameraFeeds.map((feed, index) => (
//                         <motion.div key={feed.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
//                           <div className="flex items-center gap-3">
//                             <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="p-2 bg-blue-500/20 rounded-full">
//                               {feed.type === "webcam" && <Video className="w-4 h-4 text-blue-300" />}
//                               {feed.type === "ip" && <Wifi className="w-4 h-4 text-blue-300" />}
//                               {feed.type === "rtsp" && <Radio className="w-4 h-4 text-blue-300" />}
//                               {feed.type === "drone" && <Plane className="w-4 h-4 text-blue-300" />}
//                             </motion.div>
//                             <div>
//                               <p className="text-white">{feed.name}</p>
//                               <p className="text-blue-200 text-xs uppercase">{feed.type}</p>
//                             </div>
//                           </div>
//                           <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="flex items-center gap-1">
//                             <div className="w-2 h-2 rounded-full bg-green-400" />
//                             <span className="text-green-400 text-xs">LIVE</span>
//                           </motion.div>
//                         </motion.div>
//                       ))}

//                       <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                         <Button onClick={onAddCamera} variant="outline" className="w-full border-blue-400/30 hover:border-blue-400/60 text-white">
//                           <Plus className="w-4 h-4 mr-2" />
//                           Add Another Camera
//                         </Button>
//                       </motion.div>
//                     </div>
//                   )}
//                 </motion.div>

//                 {/* Target Detection */}
//                 <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white/5 rounded-lg p-4">
//                   <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
//                     <Target className="w-5 h-5 text-blue-300" />
//                     Target Detection
//                   </h3>

//                   <div className="space-y-4">
//                     <p className="text-blue-200 text-sm">Upload target images to search in live feeds</p>

//                     <Label htmlFor="target-upload" className="flex items-center justify-center gap-2 p-6 border-2 border-dashed border-blue-400/30 rounded-lg cursor-pointer hover:border-blue-400/50 transition-all">
//                       <Upload className="w-5 h-5 text-blue-300" />
//                       <span className="text-white">Upload Target Photos</span>
//                       <Input id="target-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleTargetUpload} />
//                     </Label>

//                     {targetImages > 0 && (
//                       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
//                         <p className="text-blue-300 text-sm mb-2">{targetImages} target image{targetImages > 1 ? "s" : ""} uploaded</p>
//                         <div className="flex flex-wrap gap-2">
//                           {Array.from({ length: Math.min(targetImages, 4) }).map((_, i) => (
//                             <div key={i} className="w-12 h-12 bg-blue-500/20 border border-blue-400/30 rounded flex items-center justify-center">
//                               <Target className="w-4 h-4 text-blue-300" />
//                             </div>
//                           ))}
//                           {targetImages > 4 && (
//                             <div className="w-12 h-12 bg-blue-500/20 border border-blue-400/30 rounded flex items-center justify-center">
//                               <span className="text-blue-300 text-xs">+{targetImages - 4}</span>
//                             </div>
//                           )}
//                         </div>
//                       </motion.div>
//                     )}

//                     <div className="flex gap-2">
//                       <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="flex-1">
//                         <Button onClick={startTargetSearch} disabled={targetImages === 0 || isTargetSearchActive} className="w-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50">
//                           <Target className="w-4 h-4 mr-2" />
//                           {isTargetSearchActive ? "Searching..." : "Start Target Search"}
//                         </Button>
//                       </motion.div>

//                       <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                         <Button onClick={showLiveResults} disabled={cameraFeeds.length === 0} variant="outline" className="border-blue-400/30 hover:border-blue-400/60 text-white disabled:opacity-50">
//                           Show
//                         </Button>
//                       </motion.div>
//                     </div>
//                   </div>
//                 </motion.div>

//                 {/* AI Detection */}
//                 <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white/5 rounded-lg p-4">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="text-white font-semibold flex items-center gap-2">
//                       <Brain className="w-5 h-5 text-blue-300" />
//                       AI Detection
//                     </h3>
//                     {isDetecting && (
//                       <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full bg-blue-400" />
//                     )}
//                   </div>

//                   <div className="space-y-4">
//                     <p className="text-blue-200 text-sm">Use AI to detect anomalies and objects in live feeds</p>

//                     {cameraFeeds.length === 0 && (
//                       <div className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg flex items-start gap-2">
//                         <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5" />
//                         <p className="text-blue-200 text-sm">Connect at least one camera to start AI detection</p>
//                       </div>
//                     )}

//                     {isDetecting && (
//                       <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
//                         <div className="flex items-center gap-2">
//                           <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full" />
//                           <p className="text-blue-300 text-sm">AI Detection Active</p>
//                         </div>
//                         <p className="text-blue-200 text-sm mt-2">Analyzing {cameraFeeds.length} camera feed{cameraFeeds.length > 1 ? "s" : ""}</p>
//                       </motion.div>
//                     )}

//                     <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
//                       <Button onClick={isDetecting ? stopAIDetection : startAIDetection} disabled={cameraFeeds.length === 0} className={`w-full ${isDetecting ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"} text-white disabled:opacity-50`}>
//                         <Brain className="w-4 h-4 mr-2" />
//                         {isDetecting ? "Stop AI Detection" : "Start AI Detection"}
//                       </Button>
//                     </motion.div>

//                     {detections.length > 0 && (
//                       <div className="text-center p-2 bg-blue-500/10 border border-blue-400/30 rounded-lg">
//                         <p className="text-blue-300 text-sm">{detections.length} detection{detections.length > 1 ? "s" : ""} recorded</p>
//                       </div>
//                     )}
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <div className="flex-1 flex flex-col">
//           <div className="flex-1 p-6">
//             <div className="h-full">
//               {cameraFeeds.length === 0 ? (
//                 <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex items-center justify-center">
//                   <div className="text-center max-w-md">
//                     <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mb-6">
//                       <Camera className="w-24 h-24 text-blue-400/50 mx-auto" />
//                     </motion.div>
//                     <h3 className="text-white text-xl mb-4">No Camera Feeds</h3>
//                     <p className="text-blue-200 mb-6">Connect cameras to start live monitoring and AI detection</p>
//                     <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
//                       <Button onClick={onAddCamera} className="bg-blue-500 hover:bg-blue-600 text-white">
//                         <Plus className="w-4 h-4 mr-2" />
//                         Add Your First Camera
//                       </Button>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               ) : (
//                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
//                   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-fr">
//                     {cameraFeeds.map((feed, index) => {
//                       const feedDetections = detections.filter((d) => d.cameraId === feed.id).length;
//                       const hasRecentDetection = recentDetectionCameraId === feed.id;
//                       return (
//                         <motion.div key={feed.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className={`relative bg-black/50 rounded-lg border overflow-hidden aspect-square ${hasRecentDetection ? "border-blue-400 shadow-lg shadow-blue-400/50" : "border-blue-400/30"}`}>
//                           {hasRecentDetection && <motion.div initial={{ opacity: 0.5 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 bg-blue-400/20 z-10" />}

//                           {feed.type === "webcam" && feed.stream ? (
//                             <video autoPlay playsInline muted className="w-full h-full object-cover" ref={(el) => { if (el && el.srcObject !== feed.stream) el.srcObject = feed.stream; }} />
//                           ) : feed.type === "ip" && feed.config?.url ? (
//                             feed.config.url.endsWith(".m3u8") ? <IPHLSPlayer url={feed.config.url} /> : <img src={feed.config.url} alt={feed.name} className="w-full h-full object-cover" />
//                           ) : (
//                             <div className="absolute inset-0 flex flex-col items-center justify-center">
//                               <Video className="w-12 h-12 text-blue-400/50 mb-2" />
//                               <p className="text-blue-300 uppercase">{feed.name}</p>
//                             </div>
//                           )}

//                           <motion.div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50" animate={{ y: [0, "100%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />

//                           <div className="absolute top-3 left-3 px-3 py-1 bg-white/10 border border-blue-400/30 rounded text-blue-300 text-sm">{feed.type.toUpperCase()}</div>
//                           <div className="absolute top-3 right-3 px-3 py-1 bg-red-500/20 border border-red-500/50 rounded text-red-400 flex items-center gap-2 text-sm">
//                             <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 rounded-full bg-red-400" />
//                             REC
//                           </div>

//                           {feedDetections > 0 && (
//                             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-3 right-3 px-3 py-1 bg-blue-500/30 border border-blue-400/50 rounded text-blue-300 flex items-center gap-2 text-sm">
//                               <Target className="w-3 h-3" />
//                               {feedDetections}
//                             </motion.div>
//                           )}

//                           <div className="absolute bottom-3 left-3 text-blue-300 text-sm">{new Date().toLocaleTimeString()}</div>
//                         </motion.div>
//                       );
//                     })}
//                   </div>
//                 </motion.div>
//               )}
//             </div>
//           </div>

//           {detections.length > 0 && (
//             <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="h-48 border-t border-blue-400/30 bg-white/5 backdrop-blur-sm">
//               <div className="p-4">
//                 <div className="flex items-center justify-between mb-4">
//                   <h3 className="text-white font-semibold flex items-center gap-2">
//                     <Target className="w-5 h-5 text-blue-300" />
//                     Recent Detections
//                   </h3>
//                   <Button onClick={() => setDetections([])} variant="outline" size="sm" className="border-blue-400/30 hover:border-blue-400/60 text-white">Clear All</Button>
//                 </div>

//                 <ScrollArea className="h-24">
//                   <div className="flex gap-3 pb-2">
//                     {detections.slice(0, 10).map((detection) => (
//                       <motion.div key={detection.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-shrink-0 w-48 p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
//                         <div className="flex items-center justify-between mb-1">
//                           <span className="text-blue-300 text-sm font-medium">{detection.object}</span>
//                           <Badge variant="outline" className="border-blue-400/50 text-blue-300 text-xs">{detection.confidence}%</Badge>
//                         </div>
//                         <p className="text-blue-200 text-xs">{detection.cameraName}</p>
//                         <p className="text-blue-200 text-xs">{detection.timestamp.toLocaleTimeString()}</p>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </ScrollArea>
//               </div>
//             </motion.div>
//           )}
//         </div>
//       </div>

//       <DetectionAlert isVisible={alertVisible} detection={currentAlert} onClose={() => { setAlertVisible(false); setCurrentAlert(null); }} />
//     </div>
//   );
// }


import { motion, AnimatePresence } from "motion/react";
import {
  Video,
  Wifi,
  Radio,
  Plane,
  Upload,
  ArrowLeft,
  Shield,
  Camera,
  Target,
  Brain,
  AlertCircle,
  Plus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { DetectionAlert } from "./DetectionAlert";
import { useState, useEffect, useRef, useCallback } from "react";
import Hls from "hls.js";

// Backend WebSocket URL
const BACKEND_WS_URL = "ws://localhost:8000/ws";

interface IPHLSPlayerProps {
  url: string;
}

function IPHLSPlayer({ url }: IPHLSPlayerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(url);
      hls.attachMedia(el);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        el.play().catch(() => {});
      });
      return () => hls.destroy();
    }

    if (el.canPlayType("application/vnd.apple.mpegurl")) {
      el.src = url;
      el.play().catch(() => {});
    }
  }, [url]);

  return <video ref={videoRef} controls autoPlay className="w-full h-full object-cover" />;
}

type CameraType = "webcam" | "ip" | "rtsp" | "drone";

interface CameraConfig {
  url?: string;
  [key: string]: any;
}

interface CameraFeed {
  id: string;
  type: CameraType;
  name: string;
  config?: CameraConfig;
  stream?: MediaStream;
}

interface LiveCameraProps {
  onBack: () => void;
  cameraFeeds: CameraFeed[];
  onAddCamera: () => void;
}

interface Detection {
  id: string;
  object: string;
  confidence: number;
  timestamp: Date;
  cameraId: string;
  cameraName: string;
  bbox?: number[]; // [x, y, width, height]
}

interface BackendDetection {
  label: string;
  confidence: number;
  bbox: number[];
}

export function LiveCamera({ onBack, cameraFeeds, onAddCamera }: LiveCameraProps) {
  const [targetImages, setTargetImages] = useState<number>(0);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [recentDetectionCameraId, setRecentDetectionCameraId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isTargetSearchActive, setIsTargetSearchActive] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [currentAlert, setCurrentAlert] = useState<Detection | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<"disconnected" | "connecting" | "connected" | "error">("disconnected");

  const wsRef = useRef<WebSocket | null>(null);
  const peerConnectionsRef = useRef<Record<string, RTCPeerConnection>>({});
  const canvasRefs = useRef<Record<string, HTMLCanvasElement>>({});

  // Dangerous objects that trigger alerts
  const ALERT_OBJECTS = ["knife", "gun", "weapon", "fire", "smoke", "person"];

  const handleTargetUpload = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setTargetImages((n) => n + files.length);

    // Upload to backend for target detection
    for (let i = 0; i < files.length; i++) {
      const formData = new FormData();
      formData.append("file", files[i]);

      try {
        const response = await fetch("http://localhost:8000/target-detection", {
          method: "POST",
          body: formData,
        });
        const data = await response.json();
        console.log("Target detection result:", data);
      } catch (error) {
        console.error("Error uploading target image:", error);
      }
    }
  }, []);

  // Initialize WebSocket connection
  useEffect(() => {
    if (cameraFeeds.length === 0) return;

    console.log("Connecting to backend WebSocket...");
    setConnectionStatus("connecting");

    const ws = new WebSocket(BACKEND_WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      setConnectionStatus("connected");
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        console.log("Received from backend:", data);

        if (data.type === "answer") {
          handleAnswer(data);
        } else if (data.type === "detections") {
          handleDetections(data);
        } else if (data.type === "error") {
          console.error("Backend error:", data.message);
          setConnectionStatus("error");
        }
      } catch (error) {
        console.error("Error parsing message:", error);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
      setConnectionStatus("error");
    };

    ws.onclose = () => {
      console.log("WebSocket closed");
      setConnectionStatus("disconnected");
    };

    return () => {
      console.log("Cleaning up WebSocket connection");
      ws.close();
      Object.values(peerConnectionsRef.current).forEach((pc) => {
        pc.close();
      });
      peerConnectionsRef.current = {};
    };
  }, [cameraFeeds.length > 0]);

  // Setup WebRTC for each camera feed
  useEffect(() => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) return;
    if (cameraFeeds.length === 0) return;

    cameraFeeds.forEach((camera) => {
      if (!camera.stream || peerConnectionsRef.current[camera.id]) return;

      setupWebRTC(camera);
    });
  }, [cameraFeeds, connectionStatus]);

  const setupWebRTC = async (camera: CameraFeed) => {
    if (!camera.stream || !wsRef.current) return;

    console.log(`Setting up WebRTC for camera: ${camera.id}`);

    const pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    peerConnectionsRef.current[camera.id] = pc;

    // Add camera stream tracks to peer connection
    camera.stream.getTracks().forEach((track) => {
      pc.addTrack(track, camera.stream!);
    });

    // Handle ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate && wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({
            type: "candidate",
            cameraId: camera.id,
            candidate: {
              candidate: event.candidate.candidate,
              sdpMid: event.candidate.sdpMid,
              sdpMLineIndex: event.candidate.sdpMLineIndex,
            },
          })
        );
      }
    };

    // Handle connection state changes
    pc.onconnectionstatechange = () => {
      console.log(`Connection state for ${camera.id}:`, pc.connectionState);
    };

    try {
      // Create and send offer
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);

      if (wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(
          JSON.stringify({
            type: "offer",
            cameraId: camera.id,
            sdp: offer.sdp,
          })
        );
      }
    } catch (error) {
      console.error(`Error setting up WebRTC for ${camera.id}:`, error);
    }
  };

  const handleAnswer = async (data: any) => {
    const pc = peerConnectionsRef.current[data.cameraId];
    if (!pc) return;

    try {
      await pc.setRemoteDescription(
        new RTCSessionDescription({
          type: "answer",
          sdp: data.sdp,
        })
      );
      console.log(`Answer set for camera: ${data.cameraId}`);
    } catch (error) {
      console.error("Error setting remote description:", error);
    }
  };

  const handleDetections = (data: any) => {
    const { cameraId, objects, timestamp } = data;
    
    if (!objects || objects.length === 0) return;

    const camera = cameraFeeds.find((f) => f.id === cameraId);
    if (!camera) return;

    // Convert backend detections to frontend format
    const newDetections: Detection[] = objects.map((obj: BackendDetection) => ({
      id: `detection-${Date.now()}-${Math.random()}`,
      object: obj.label,
      confidence: Math.round(obj.confidence * 100),
      timestamp: new Date(),
      cameraId: cameraId,
      cameraName: camera.name,
      bbox: obj.bbox,
    }));

    setDetections((prev) => [...newDetections, ...prev].slice(0, 50));
    setRecentDetectionCameraId(cameraId);
    setTimeout(() => setRecentDetectionCameraId(null), 500);

    // Draw bounding boxes
    newDetections.forEach((detection) => {
      if (detection.bbox) {
        drawBoundingBox(cameraId, detection);
      }
    });

    // Check for alerts
    newDetections.forEach((detection) => {
      if (ALERT_OBJECTS.some((alert) => detection.object.toLowerCase().includes(alert.toLowerCase()))) {
        setCurrentAlert(detection);
        setAlertVisible(true);
      }
    });
  };

  const drawBoundingBox = (cameraId: string, detection: Detection) => {
    const canvas = canvasRefs.current[cameraId];
    if (!canvas || !detection.bbox) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const [x, y, width, height] = detection.bbox;

    // Draw bounding box
    ctx.strokeStyle = "#00ff00";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, width, height);

    // Draw label
    ctx.fillStyle = "rgba(0, 255, 0, 0.8)";
    const text = `${detection.object} ${detection.confidence}%`;
    ctx.font = "16px Arial";
    const textWidth = ctx.measureText(text).width;
    ctx.fillRect(x, y - 25, textWidth + 10, 25);

    ctx.fillStyle = "#000";
    ctx.fillText(text, x + 5, y - 7);
  };

  const startAIDetection = useCallback(() => {
    if (cameraFeeds.length === 0) return;
    setIsDetecting(true);
    console.log("AI Detection started - backend will send detections via WebSocket");
  }, [cameraFeeds]);

  const stopAIDetection = useCallback(() => {
    setIsDetecting(false);
    console.log("AI Detection stopped");
  }, []);

  const startTargetSearch = useCallback(() => {
    if (targetImages === 0) return;
    setIsTargetSearchActive(true);
    console.log("Target search started");
    
    setTimeout(() => {
      setIsTargetSearchActive(false);
      console.log("Target search completed");
    }, 3000);
  }, [targetImages]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 dark relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
            }}
            animate={{
              x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1920),
              y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 1080),
            }}
            transition={{ duration: Math.random() * 20 + 15, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] opacity-30" />

      <motion.div initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="relative z-10 border-b border-blue-400/30 bg-white/10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={onBack} variant="outline" className="border-blue-400/30 hover:border-blue-400/60 text-white">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </motion.div>
            <div className="flex items-center gap-3">
              <motion.div animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>
                <Shield className="w-8 h-8 text-blue-300" />
              </motion.div>
              <div>
                <h1 className="text-white text-2xl font-bold tracking-wider">LIVE CAMERA MONITORING</h1>
                <p className="text-blue-200">Real-time AI Object Detection</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Connection Status */}
            <div className="flex items-center gap-2 px-3 py-1 bg-white/10 rounded-lg border border-blue-400/30">
              <div className={`w-2 h-2 rounded-full ${
                connectionStatus === "connected" ? "bg-green-500" :
                connectionStatus === "connecting" ? "bg-yellow-500 animate-pulse" :
                connectionStatus === "error" ? "bg-red-500" :
                "bg-gray-500"
              }`} />
              <span className="text-white text-sm capitalize">{connectionStatus}</span>
            </div>

            <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <span className="text-red-400">RECORDING</span>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button onClick={() => setSidebarOpen((s) => !s)} variant="outline" size="icon" className="border-blue-400/30 hover:border-blue-400/60 text-white">
                {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="relative z-10 flex h-[calc(100vh-80px)]">
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div initial={{ x: -400, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -400, opacity: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }} className="w-96 bg-white/10 backdrop-blur-sm border-r border-blue-400/30 overflow-y-auto">
              <div className="p-6 space-y-6">
                {/* Camera Sources */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <Camera className="w-5 h-5 text-blue-300" />
                      Camera Sources ({cameraFeeds.length})
                    </h3>
                  </div>

                  {cameraFeeds.length === 0 ? (
                    <div className="text-center py-8 border-2 border-dashed border-blue-400/30 rounded-lg">
                      <Camera className="w-12 h-12 text-blue-400/50 mx-auto mb-3" />
                      <p className="text-blue-200 mb-4">No cameras connected</p>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button onClick={onAddCamera} className="bg-blue-500 hover:bg-blue-600 text-white">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Camera
                        </Button>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {cameraFeeds.map((feed, index) => (
                        <motion.div key={feed.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="flex items-center justify-between p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                          <div className="flex items-center gap-3">
                            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="p-2 bg-blue-500/20 rounded-full">
                              {feed.type === "webcam" && <Video className="w-4 h-4 text-blue-300" />}
                              {feed.type === "ip" && <Wifi className="w-4 h-4 text-blue-300" />}
                              {feed.type === "rtsp" && <Radio className="w-4 h-4 text-blue-300" />}
                              {feed.type === "drone" && <Plane className="w-4 h-4 text-blue-300" />}
                            </motion.div>
                            <div>
                              <p className="text-white">{feed.name}</p>
                              <p className="text-blue-200 text-xs uppercase">{feed.type}</p>
                            </div>
                          </div>
                          <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-400" />
                            <span className="text-green-400 text-xs">LIVE</span>
                          </motion.div>
                        </motion.div>
                      ))}

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button onClick={onAddCamera} variant="outline" className="w-full border-blue-400/30 hover:border-blue-400/60 text-white">
                          <Plus className="w-4 h-4 mr-2" />
                          Add Another Camera
                        </Button>
                      </motion.div>
                    </div>
                  )}
                </motion.div>

                {/* Target Detection */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-white/5 rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-300" />
                    Target Detection
                  </h3>

                  <div className="space-y-4">
                    <p className="text-blue-200 text-sm">Upload target images to search in live feeds</p>

                    <Label htmlFor="target-upload" className="flex items-center justify-center gap-2 p-6 border-2 border-dashed border-blue-400/30 rounded-lg cursor-pointer hover:border-blue-400/50 transition-all">
                      <Upload className="w-5 h-5 text-blue-300" />
                      <span className="text-white">Upload Target Photos</span>
                      <Input id="target-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleTargetUpload} />
                    </Label>

                    {targetImages > 0 && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                        <p className="text-blue-300 text-sm mb-2">{targetImages} target image{targetImages > 1 ? "s" : ""} uploaded</p>
                      </motion.div>
                    )}

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button onClick={startTargetSearch} disabled={targetImages === 0 || isTargetSearchActive} className="w-full bg-blue-500 hover:bg-blue-600 text-white disabled:opacity-50">
                        <Target className="w-4 h-4 mr-2" />
                        {isTargetSearchActive ? "Searching..." : "Start Target Search"}
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                {/* AI Detection */}
                <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="bg-white/5 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                      <Brain className="w-5 h-5 text-blue-300" />
                      AI Detection
                    </h3>
                    {isDetecting && (
                      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-2 h-2 rounded-full bg-blue-400" />
                    )}
                  </div>

                  <div className="space-y-4">
                    <p className="text-blue-200 text-sm">Real-time object detection powered by YOLO AI</p>

                    {cameraFeeds.length === 0 && (
                      <div className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5" />
                        <p className="text-blue-200 text-sm">Connect at least one camera to start AI detection</p>
                      </div>
                    )}

                    {connectionStatus !== "connected" && cameraFeeds.length > 0 && (
                      <div className="p-3 bg-yellow-500/10 border border-yellow-400/30 rounded-lg flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5" />
                        <p className="text-yellow-200 text-sm">Connecting to backend...</p>
                      </div>
                    )}

                    {isDetecting && (
                      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                        <div className="flex items-center gap-2">
                          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full" />
                          <p className="text-blue-300 text-sm">AI Detection Active</p>
                        </div>
                        <p className="text-blue-200 text-sm mt-2">Analyzing {cameraFeeds.length} camera feed{cameraFeeds.length > 1 ? "s" : ""}</p>
                      </motion.div>
                    )}

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button onClick={isDetecting ? stopAIDetection : startAIDetection} disabled={cameraFeeds.length === 0 || connectionStatus !== "connected"} className={`w-full ${isDetecting ? "bg-red-500 hover:bg-red-600" : "bg-blue-500 hover:bg-blue-600"} text-white disabled:opacity-50`}>
                        <Brain className="w-4 h-4 mr-2" />
                        {isDetecting ? "Stop AI Detection" : "Start AI Detection"}
                      </Button>
                    </motion.div>

                    {detections.length > 0 && (
                      <div className="text-center p-2 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                        <p className="text-blue-300 text-sm">{detections.length} detection{detections.length > 1 ? "s" : ""} recorded</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col">
          <div className="flex-1 p-6">
            <div className="h-full">
              {cameraFeeds.length === 0 ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="h-full flex items-center justify-center">
                  <div className="text-center max-w-md">
                    <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="mb-6">
                      <Camera className="w-24 h-24 text-blue-400/50 mx-auto" />
                    </motion.div>
                    <h3 className="text-white text-xl mb-4">No Camera Feeds</h3>
                    <p className="text-blue-200 mb-6">Connect cameras to start live monitoring and AI detection</p>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button onClick={onAddCamera} className="bg-blue-500 hover:bg-blue-600 text-white">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Your First Camera
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 auto-rows-fr">
                    {cameraFeeds.map((feed, index) => {
                      const feedDetections = detections.filter((d) => d.cameraId === feed.id).length;
                      const hasRecentDetection = recentDetectionCameraId === feed.id;
                      return (
                        <motion.div key={feed.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className={`relative bg-black/50 rounded-lg border overflow-hidden aspect-square ${hasRecentDetection ? "border-blue-400 shadow-lg shadow-blue-400/50" : "border-blue-400/30"}`}>
                          {hasRecentDetection && <motion.div initial={{ opacity: 0.5 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} className="absolute inset-0 bg-blue-400/20 z-10" />}

                          <div className="relative w-full h-full">
                            {feed.type === "webcam" && feed.stream ? (
                              <>
                                <video autoPlay playsInline muted className="w-full h-full object-cover" ref={(el) => {
                                  if (el && el.srcObject !== feed.stream) {
                                    el.srcObject = feed.stream;
                                  }
                                }} />
                                <canvas
                                  ref={(el) => {
                                    if (el) canvasRefs.current[feed.id] = el;
                                  }}
                                  className="absolute top-0 left-0 w-full h-full pointer-events-none"
                                />
                              </>
                            ) : feed.type === "ip" && feed.config?.url ? (
                              feed.config.url.endsWith(".m3u8") ? (
                                <IPHLSPlayer url={feed.config.url} />
                              ) : (
                                <img src={feed.config.url} alt={feed.name} className="w-full h-full object-cover" />
                              )
                            ) : (
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <Video className="w-12 h-12 text-blue-400/50 mb-2" />
                                <p className="text-blue-300 uppercase">{feed.name}</p>
                              </div>
                            )}
                          </div>

                          <motion.div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-50" animate={{ y: [0, "100%"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />

                          <div className="absolute top-3 left-3 px-3 py-1 bg-white/10 border border-blue-400/30 rounded text-blue-300 text-sm">{feed.type.toUpperCase()}</div>
                          <div className="absolute top-3 right-3 px-3 py-1 bg-red-500/20 border border-red-500/50 rounded text-red-400 flex items-center gap-2 text-sm">
                            <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ duration: 1, repeat: Infinity }} className="w-2 h-2 rounded-full bg-red-400" />
                            REC
                          </div>

                          {feedDetections > 0 && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute bottom-3 right-3 px-3 py-1 bg-blue-500/30 border border-blue-400/50 rounded text-blue-300 flex items-center gap-2 text-sm">
                              <Target className="w-3 h-3" />
                              {feedDetections}
                            </motion.div>
                          )}

                          <div className="absolute bottom-3 left-3 text-blue-300 text-sm">{new Date().toLocaleTimeString()}</div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {detections.length > 0 && (
            <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="h-48 border-t border-blue-400/30 bg-white/5 backdrop-blur-sm">
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-semibold flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-300" />
                    Recent Detections
                  </h3>
                  <Button onClick={() => setDetections([])} variant="outline" size="sm" className="border-blue-400/30 hover:border-blue-400/60 text-white">
                    Clear All
                  </Button>
                </div>

                <ScrollArea className="h-24">
                  <div className="flex gap-3 pb-2">
                    {detections.slice(0, 10).map((detection) => (
                      <motion.div key={detection.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-shrink-0 w-48 p-3 bg-blue-500/10 border border-blue-400/30 rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-blue-300 text-sm font-medium">{detection.object}</span>
                          <Badge variant="outline" className="border-blue-400/50 text-blue-300 text-xs">
                            {detection.confidence}%
                          </Badge>
                        </div>
                        <p className="text-blue-200 text-xs">{detection.cameraName}</p>
                        <p className="text-blue-200 text-xs">{detection.timestamp.toLocaleTimeString()}</p>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </motion.div>
          )}
        </div>
      </div>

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