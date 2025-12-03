import { Suspense, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, PerspectiveCamera } from '@react-three/drei';

interface ModelProps {
  url: string;
}

function Model({ url }: ModelProps) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={1.5} />;
}

function LoadingPlaceholder() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#2F855A" wireframe />
    </mesh>
  );
}

interface ModelViewerProps {
  modelPath: string;
}

export default function ModelViewer({ modelPath }: ModelViewerProps) {
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const controlsRef = useRef<any>(null);

  const handleZoomIn = () => {
    if (controlsRef.current) {
      const camera = controlsRef.current.object;
      camera.position.multiplyScalar(0.8);
      controlsRef.current.update();
    }
  };

  const handleZoomOut = () => {
    if (controlsRef.current) {
      const camera = controlsRef.current.object;
      camera.position.multiplyScalar(1.2);
      controlsRef.current.update();
    }
  };

  const handleRotateLeft = () => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
      const newAzimuth = controlsRef.current.getAzimuthalAngle() + Math.PI / 8;
      controlsRef.current.setAzimuthalAngle(newAzimuth);
    }
  };

  const handleRotateRight = () => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
      const newAzimuth = controlsRef.current.getAzimuthalAngle() - Math.PI / 8;
      controlsRef.current.setAzimuthalAngle(newAzimuth);
    }
  };

  return (
    <div className="w-full h-full min-h-[400px] lg:min-h-0 bg-white rounded-2xl overflow-hidden shadow-avian-lg relative border border-[#E2E8F0]">
      {error ? (
        <div className="w-full h-full flex items-center justify-center bg-[#F4F1EA]">
          <div className="text-center p-8">
            <div className="text-6xl mb-4">⚠️</div>
            <p className="text-[#2F855A] font-semibold mb-2">Failed to load 3D model</p>
            <p className="text-muted text-sm">Model path: {modelPath}</p>
            <p className="text-muted text-sm mt-2">Please check if the GLB file exists</p>
          </div>
        </div>
      ) : (
        <>
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white z-10">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-[#2F855A] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-[#2F855A] font-semibold">Loading 3D Model...</p>
              </div>
            </div>
          )}
          
          <Canvas
            onCreated={() => setLoading(false)}
            onError={() => {
              setError(true);
              setLoading(false);
            }}
            gl={{ antialias: true, alpha: false }}
            style={{ background: '#FFFFFF' }}
          >
            <color attach="background" args={['#FFFFFF']} />
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.8} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.2} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            <directionalLight position={[0, 5, 5]} intensity={0.6} />
            
            <Suspense fallback={<LoadingPlaceholder />}>
              <Model url={modelPath} />
              <Environment preset="studio" />
            </Suspense>
            
            <OrbitControls
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={1}
              maxDistance={15}
              autoRotate={false}
            />
          </Canvas>
          
          {/* Close Button (Top Right) */}
          <button
            onClick={() => window.history.back()}
            className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-gray-600 hover:text-gray-900 border border-gray-200"
            aria-label="Close"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Rotation Controls (Left & Right Arrows) */}
          <div className="absolute top-1/2 left-4 -translate-y-1/2">
            <button
              onClick={handleRotateLeft}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-gray-700 hover:text-[#2F855A] border border-gray-200"
              aria-label="Rotate Left"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          </div>

          <div className="absolute top-1/2 right-4 -translate-y-1/2">
            <button
              onClick={handleRotateRight}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-gray-700 hover:text-[#2F855A] border border-gray-200"
              aria-label="Rotate Right"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Zoom Controls (Bottom Right) */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <button
              onClick={handleZoomIn}
              className="w-10 h-10 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-gray-700 hover:text-[#2F855A] font-bold text-xl border border-gray-200"
              aria-label="Zoom In"
            >
              +
            </button>
            <button
              onClick={handleZoomOut}
              className="w-10 h-10 bg-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-gray-700 hover:text-[#2F855A] font-bold text-xl border border-gray-200"
              aria-label="Zoom Out"
            >
              −
            </button>
          </div>

          {/* Info Badge (Bottom Left) */}
          <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 text-xs text-gray-600 shadow-lg border border-gray-200">
            <p className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#2F855A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m-1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Drag to rotate • Scroll to zoom</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
}