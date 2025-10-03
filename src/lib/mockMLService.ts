/**
 * Mock ML Detection Service
 * Simulates backend AI/ML model for object detection
 * 
 * In production, this would be replaced with actual API calls to your backend
 * Example: POST /api/detection/start with camera feed data
 */

export interface DetectionConfig {
  cameraId: string;
  cameraType: 'webcam' | 'ip' | 'rtsp' | 'drone';
  modelType: 'object-detection' | 'face-recognition' | 'anomaly-detection';
}

export interface DetectionResult {
  object: string;
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  timestamp: Date;
}

const DETECTION_OBJECTS = {
  common: ['Person', 'Vehicle', 'Bicycle', 'Backpack', 'Phone', 'Laptop'],
  security: ['Face', 'License Plate', 'Weapon', 'Suspicious Activity'],
  animals: ['Dog', 'Cat', 'Bird'],
  vehicles: ['Car', 'Truck', 'Motorcycle', 'Bus'],
  general: ['Crowd', 'Package', 'Sign', 'Door', 'Window']
};

class MockMLService {
  private isActive = false;
  
  /**
   * Simulates sending camera feed to backend ML service
   * In production: POST request to /api/ml/detect
   */
  async startDetection(config: DetectionConfig): Promise<boolean> {
    console.log('🤖 ML Service: Starting detection', config);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    this.isActive = true;
    return true;
  }

  /**
   * Simulates stopping ML detection
   * In production: POST request to /api/ml/stop
   */
  async stopDetection(): Promise<boolean> {
    console.log('🤖 ML Service: Stopping detection');
    await new Promise(resolve => setTimeout(resolve, 200));
    this.isActive = false;
    return true;
  }

  /**
   * Simulates getting detection results from backend
   * In production: WebSocket connection or Server-Sent Events
   * ws://your-backend/ml/detections or GET /api/ml/detections/stream
   */
  generateMockDetection(): DetectionResult {
    const allObjects = [
      ...DETECTION_OBJECTS.common,
      ...DETECTION_OBJECTS.security,
      ...DETECTION_OBJECTS.animals,
      ...DETECTION_OBJECTS.vehicles,
      ...DETECTION_OBJECTS.general
    ];

    const randomObject = allObjects[Math.floor(Math.random() * allObjects.length)];
    const confidence = Math.floor(Math.random() * 30 + 70); // 70-99%

    return {
      object: randomObject,
      confidence,
      boundingBox: {
        x: Math.random() * 800,
        y: Math.random() * 600,
        width: Math.random() * 200 + 50,
        height: Math.random() * 200 + 50
      },
      timestamp: new Date()
    };
  }

  /**
   * Get backend health status
   * In production: GET /api/ml/health
   */
  async getHealthStatus(): Promise<{ status: 'online' | 'offline'; modelLoaded: boolean }> {
    return {
      status: 'online',
      modelLoaded: true
    };
  }
}

export const mlService = new MockMLService();
