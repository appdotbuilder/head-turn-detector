interface FaceMeshConstructorOptions {
  locateFile: (file: string) => string;
}

interface FaceMeshOptions {
  maxNumFaces: number;
  refineLandmarks: boolean;
  minDetectionConfidence: number;
  minTrackingConfidence: number;
}

interface FaceLandmark {
  x: number;
  y: number;
  z?: number;
}

interface FaceMeshResults {
  multiFaceLandmarks?: FaceLandmark[][];
}

interface CameraOptions {
  onFrame: () => Promise<void> | void;
  width: number;
  height: number;
}

interface MediaPipeFaceMesh {
  setOptions(options: FaceMeshOptions): void;
  onResults(callback: (results: FaceMeshResults) => void): void;
  send(config: { image: HTMLVideoElement | HTMLImageElement | HTMLCanvasElement }): Promise<void>;
  close(): void;
}

interface MediaPipeCamera {
  start(): Promise<void>;
  stop(): void;
}

declare global {
  interface Window {
    FaceMesh?: {
      new (options: FaceMeshConstructorOptions): MediaPipeFaceMesh;
    };
    Camera?: {
      new (video: HTMLVideoElement, options: CameraOptions): MediaPipeCamera;
    };
  }
}