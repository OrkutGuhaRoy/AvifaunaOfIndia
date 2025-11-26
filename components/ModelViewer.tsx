import { Suspense, useState } from 'react';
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
      <meshStandardMaterial color="#68A973" wireframe />
    </mesh>
  );
}

interface ModelViewerProps {
  modelPath: string;
}

export default function ModelViewer({ modelPath }: ModelViewerProps) {
  const [error, setError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  return (
    <div className="w-full h-[500px] md:h-[600px] bg-gradient-to-b from-greenLight/20 to-white rounded-lg overflow-hidden shadow-card relative">
      {error ? (
        <div className="w-full h-full flex items-center justify-center bg-greenLight/10">
          <div className="text-center p-8">
            <div className="text-6xl mb-4">⚠️</div>
            <p className="text-greenPrimary font-semibold mb-2">Failed to load 3D model</p>
            <p className="text-warmGray text-sm">Model path: {modelPath}</p>
            <p className="text-warmGray text-sm mt-2">Please check if the GLB file exists</p>
          </div>
        </div>
      ) : (
        <>
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 z-10">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-greenPrimary mx-auto mb-4"></div>
                <p className="text-greenPrimary font-semibold">Loading 3D Model...</p>
              </div>
            </div>
          )}
          
          <Canvas
            onCreated={() => setLoading(false)}
            onError={() => {
              setError(true);
              setLoading(false);
            }}
            gl={{ antialias: true, alpha: true }}
          >
            <PerspectiveCamera makeDefault position={[0, 0, 5]} />
            <ambientLight intensity={0.6} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.4} />
            <directionalLight position={[0, 5, 5]} intensity={0.5} />
            
            <Suspense fallback={<LoadingPlaceholder />}>
              <Model url={modelPath} />
              <Environment preset="sunset" />
            </Suspense>
            
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={1}
              maxDistance={15}
              autoRotate={false}
            />
          </Canvas>
          
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 text-sm text-warmGray shadow-md">
            <p className="flex items-center gap-2">
              <span>💡</span>
              <span className="hidden sm:inline">Click and drag to rotate • Scroll to zoom • Right-click to pan</span>
              <span className="sm:hidden">Drag to rotate • Pinch to zoom</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
}