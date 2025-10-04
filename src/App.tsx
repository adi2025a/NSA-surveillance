import { useState } from 'react';
import { IntroScreen } from './components/IntroScreen';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { Dashboard } from './components/Dashboard';
import { LiveCamera } from './components/LiveCamera';
import { RecordedVideo } from './components/RecordedVideo';
import { CameraSelection } from './components/CameraSelection';
import { WebcamConfig } from './components/WebcamConfig';
import { IPCameraConfig } from './components/IPCameraConfig';
import { RTSPConfig } from './components/RTSPConfig';
import { DroneConfig } from './components/DroneConfig';

type Page = 
  | 'intro'
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'live-camera' 
  | 'recorded-video'
  | 'camera-selection'
  | 'webcam-config'
  | 'ip-camera-config'
  | 'rtsp-config'
  | 'drone-config';

interface CameraFeed {
  id: string;
  type: 'webcam' | 'ip' | 'rtsp' | 'drone';
  name: string;
  config: any;
  stream: MediaStream; 
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('intro');
  const [cameraFeeds, setCameraFeeds] = useState<CameraFeed[]>([]);

  const handleEnterSystem = () => {
    setCurrentPage('login');
  };

  const handleLogin = () => {
    setCurrentPage('dashboard');
  };

  const handleSignup = () => {
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentPage('intro');
    setCameraFeeds([]);
  };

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


  const handleWebcamConnect = (config: { deviceId: string; resolution: string; stream: MediaStream }) => {
  const newFeed: CameraFeed = {
    id: `webcam-${Date.now()}`,
    type: 'webcam',
    name: 'Webcam',
    config: { deviceId: config.deviceId, resolution: config.resolution },
    stream: config.stream, // <- directly using the MediaStream from WebcamConfig
  };
  setCameraFeeds([...cameraFeeds, newFeed]);
  setCurrentPage('live-camera'); // navigate to LiveCamera page
};


  const handleIPCameraConnect = (config: { url: string }) => {
  const newFeed: CameraFeed = {
    id: `ip-${Date.now()}`,
    type: 'ip',
    name: 'IP Camera',
    config,        // contains url
    stream: null as any, // we will render via <video>/<img> later
  };
  setCameraFeeds([...cameraFeeds, newFeed]);
  setCurrentPage('live-camera');
};

  const handleRTSPConnect = (stream: MediaStream,config: any) => {
    const newFeed: CameraFeed = {
      id: `rtsp-${Date.now()}`,
      type: 'rtsp',
      name: 'RTSP Stream',
      config,
      stream,
    };
    setCameraFeeds([...cameraFeeds, newFeed]);
    setCurrentPage('live-camera');
  };

  const handleDroneConnect = (stream: MediaStream,config: any) => {
    const newFeed: CameraFeed = {
      id: `drone-${Date.now()}`,
      type: 'drone',
      name: 'Drone Camera',
      config,
      stream,
    };
    setCameraFeeds([...cameraFeeds, newFeed]);
    setCurrentPage('live-camera');
  };

  return (
    <div className="size-full dark">
      {currentPage === 'intro' && (
        <IntroScreen onEnter={handleEnterSystem} />
      )}

      {currentPage === 'login' && (
        <Login
          onLogin={handleLogin}
          onNavigateToSignup={() => setCurrentPage('signup')}
        />
      )}
      
      {currentPage === 'signup' && (
        <Signup
          onSignup={handleSignup}
          onNavigateToLogin={() => setCurrentPage('login')}
        />
      )}
      
      {currentPage === 'dashboard' && (
        <Dashboard
          onNavigateToLiveCamera={() => setCurrentPage('live-camera')}
          onNavigateToRecorded={() => setCurrentPage('recorded-video')}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'live-camera' && (
        <LiveCamera 
          onBack={() => setCurrentPage('dashboard')}
          cameraFeeds={cameraFeeds}
          onAddCamera={() => setCurrentPage('camera-selection')}
        />
      )}
      
      {currentPage === 'camera-selection' && (
        <CameraSelection
          onBack={() => setCurrentPage('live-camera')}
          onSelectWebcam={() => setCurrentPage('webcam-config')}
          onSelectIP={() => setCurrentPage('ip-camera-config')}
          onSelectRTSP={() => setCurrentPage('rtsp-config')}
          onSelectDrone={() => setCurrentPage('drone-config')}
        />
      )}
      
      {currentPage === 'recorded-video' && (
        <RecordedVideo onBack={() => setCurrentPage('dashboard')} />
      )}

      {currentPage === 'webcam-config' && (
        <WebcamConfig
          onBack={() => setCurrentPage('live-camera')}
          onConnect={handleWebcamConnect}
        />
      )}

      {currentPage === 'ip-camera-config' && (
        <IPCameraConfig
          onBack={() => setCurrentPage('live-camera')}
          onConnect={handleIPCameraConnect}
        />
      )}

      {currentPage === 'rtsp-config' && (
        <RTSPConfig
          onBack={() => setCurrentPage('live-camera')}
          onConnect={handleRTSPConnect}
        />
      )}

      {currentPage === 'drone-config' && (
        <DroneConfig
          onBack={() => setCurrentPage('live-camera')}
          onConnect={handleDroneConnect}
        />
      )}
    </div>
  );
}
