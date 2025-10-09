import { SignalingClient } from './signaling';

export const initWebRTCStream = async (camera: CameraFeed, signalingUrl: string) => {
  if (!camera.stream) return;

  const pc = new RTCPeerConnection({
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
  });

  // Add tracks from the camera stream
  camera.stream.getTracks().forEach(track => pc.addTrack(track, camera.stream));

  // Listen for remote tracks if you want to play backend streams
  pc.ontrack = (event) => {
    console.log('Remote track received:', event.streams[0]);
  };

  const signaling = new SignalingClient(signalingUrl);

  signaling.on('answer', async (data) => {
    const answerDesc = new RTCSessionDescription(data.sdp);
    await pc.setRemoteDescription(answerDesc);
    console.log(`Received answer for camera ${camera.name}`);
  });

  // ICE candidate handling
  pc.onicecandidate = (event) => {
    if (event.candidate) {
      signaling.send('candidate', { cameraId: camera.id, candidate: event.candidate });
    }
  };

  signaling.on('candidate', async (data) => {
    if (data.candidate) {
      await pc.addIceCandidate(new RTCIceCandidate(data.candidate));
    }
  });

  // Create and send offer to backend
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
  signaling.send('offer', { cameraId: camera.id, sdp: offer });

  console.log(`Sent offer for camera ${camera.name}`);
};
