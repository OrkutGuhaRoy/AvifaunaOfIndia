import { useState, useRef } from 'react';
import Layout from '@/components/Layout';
import ModelViewer from '@/components/ModelViewer';
import birdsData from '@/data/birds.json';
import { Bird } from '@/types/bird';
import Link from 'next/link';
import { GetStaticProps, GetStaticPaths } from 'next';

interface BirdDetailProps {
  bird: Bird | null;
}

export default function BirdDetail({ bird }: BirdDetailProps) {
  const [activeTab, setActiveTab] = useState<'facts' | 'habitat' | 'diet'>('facts');
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const handlePlayAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  if (!bird) {
    return (
      <Layout title="Bird Not Found">
        <div className="container-avian section-padding text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Bird Not Found</h1>
          <Link href="/birds" className="btn-primary inline-block">
            Back to Birds
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout 
      title={`${bird.name} - Avian India`} 
      description={`Explore the 3D model and learn about ${bird.name} (${bird.scientificName})`}
    >
      {/* Desktop: Split-Screen Layout */}
      <div className="lg:flex lg:min-h-screen">
        
        {/* LEFT HALF: 3D Model Viewer - Fixed/Sticky */}
        <div className="lg:w-1/2 lg:sticky lg:top-0 lg:h-screen bg-white border-r border-gray-200">
          <div className="h-full flex flex-col">
            {/* Back Button */}
            <div className="p-6 lg:p-8">
              <Link 
                href="/birds" 
                className="inline-flex items-center gap-2 text-[#2F855A] hover:text-[#276749] font-medium transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Collection
              </Link>
            </div>

            {/* 3D Model Viewer */}
            <div className="flex-1 px-6 lg:px-8 pb-8">
              <ModelViewer modelPath={bird.modelPath} />
            </div>
          </div>
        </div>

        {/* RIGHT HALF: Bird Information - Scrollable */}
        <div className="lg:w-1/2 lg:overflow-y-auto">
          <div className="max-w-3xl mx-auto p-6 lg:p-12">
            
            {/* Header Section */}
            <div className="mb-10">
              {/* Conservation Badge */}
              <div className="mb-4">
                {bird.conservationStatus === 'Critically Endangered' && (
                  <span className="badge-status bg-red-600 text-white text-sm">
                    🔴 Critically Endangered
                  </span>
                )}
                {bird.conservationStatus === 'Vulnerable' && (
                  <span className="badge-status bg-orange-500 text-white text-sm">
                    🟠 Vulnerable
                  </span>
                )}
                {bird.conservationStatus === 'Least Concern' && (
                  <span className="badge-status bg-green-600 text-white text-sm">
                    🟢 Least Concern
                  </span>
                )}
              </div>

              <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-3" style={{ color: '#000000' }}>
                {bird.name}
              </h1>
              <p className="text-xl italic mb-6" style={{ color: '#6B7280' }}>
                {bird.scientificName}
              </p>
              <p className="text-lg leading-relaxed" style={{ color: '#374151' }}>
                {bird.shortDescription}
              </p>
            </div>

            {/* Audio Player Card */}
            {bird.audioPath && (
              <div className="card-avian p-6 mb-8 bg-gradient-to-br from-[#2F855A]/5 to-[#2C5282]/5">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={handlePlayAudio}
                    className="w-14 h-14 bg-[#2F855A] rounded-full flex items-center justify-center text-white hover:bg-[#276749] transition-all shadow-lg hover:shadow-xl"
                  >
                    {isPlaying ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                  <div className="flex-1">
                    <p className="font-semibold" style={{ color: '#1A202C' }}>
                      Listen to Bird Call
                    </p>
                    <div className="flex items-center gap-1 h-8 mt-2">
                      {/* Waveform Visualization */}
                      {[...Array(20)].map((_, i) => (
                        <div 
                          key={i} 
                          className={`w-1 rounded-full transition-all ${isPlaying ? 'bg-[#2F855A]' : 'bg-gray-300'}`}
                          style={{
                            height: `${30 + Math.random() * 70}%`,
                            opacity: isPlaying ? 0.3 + Math.random() * 0.7 : 0.5,
                            animation: isPlaying ? `pulse ${0.5 + Math.random()}s ease-in-out infinite` : 'none'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <audio 
                  ref={audioRef} 
                  src={bird.audioPath}
                  onEnded={() => setIsPlaying(false)}
                  onPause={() => setIsPlaying(false)}
                  onPlay={() => setIsPlaying(true)}
                />
              </div>
            )}

            {/* Tabbed Information */}
            <div className="mb-8">
              {/* Tabs */}
              <div className="flex border-b border-[#E2E8F0] mb-6">
                <button
                  onClick={() => setActiveTab('facts')}
                  className={`tab-avian ${activeTab === 'facts' ? 'tab-avian-active' : ''}`}
                >
                  Facts
                </button>
                <button
                  onClick={() => setActiveTab('habitat')}
                  className={`tab-avian ${activeTab === 'habitat' ? 'tab-avian-active' : ''}`}
                >
                  Habitat
                </button>
                <button
                  onClick={() => setActiveTab('diet')}
                  className={`tab-avian ${activeTab === 'diet' ? 'tab-avian-active' : ''}`}
                >
                  Diet
                </button>
              </div>

              {/* Tab Content */}
              <div className="prose max-w-none">
                {activeTab === 'facts' && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-charcoal">About</h3>
                    <p className="text-charcoal leading-relaxed">{bird.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="card-avian p-4">
                        <div className="text-3xl mb-2">📍</div>
                        <p className="text-xs text-muted mb-1">Status</p>
                        <p className="font-semibold text-charcoal">{bird.conservationStatus}</p>
                      </div>
                      <div className="card-avian p-4">
                        <div className="text-3xl mb-2">🔬</div>
                        <p className="text-xs text-muted mb-1">Scientific Name</p>
                        <p className="font-semibold text-charcoal text-sm italic">{bird.scientificName}</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'habitat' && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-charcoal">Habitat</h3>
                    <p className="text-charcoal leading-relaxed">{bird.habitat}</p>
                    
                    <div className="card-avian p-6 bg-[#F4F1EA] mt-6">
                      <h4 className="font-semibold text-charcoal mb-3 flex items-center gap-2">
                        <span className="text-2xl">🌳</span>
                        Preferred Environment
                      </h4>
                      <p className="text-sm text-muted">{bird.habitat}</p>
                    </div>
                  </div>
                )}

                {activeTab === 'diet' && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-serif font-bold text-charcoal">Diet & Feeding</h3>
                    <p className="text-charcoal leading-relaxed">
                      Information about feeding habits, preferred foods, and foraging behavior will be displayed here. 
                      This species plays an important role in the ecosystem through its dietary preferences.
                    </p>
                    
                    <div className="card-avian p-6 bg-[#F4F1EA] mt-6">
                      <h4 className="font-semibold text-charcoal mb-3 flex items-center gap-2">
                        <span className="text-2xl">🍇</span>
                        Primary Food Sources
                      </h4>
                      <ul className="text-sm text-muted space-y-2">
                        <li>• Seeds and grains</li>
                        <li>• Fruits and berries</li>
                        <li>• Insects and invertebrates</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Conservation Message */}
            <div className="card-avian p-8 bg-gradient-to-br from-[#2F855A] to-[#2C5282] text-white">
              <h3 className="text-2xl font-serif font-bold mb-4">Help Protect This Species</h3>
              <p className="mb-4 opacity-90">
                Every species plays a vital role in maintaining ecological balance. Learn how you can contribute to bird conservation:
              </p>
              <ul className="space-y-2 opacity-90">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Preserve natural habitats and green spaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Reduce plastic use and pollution</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Support bird-friendly urban planning</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Participate in citizen science projects</span>
                </li>
              </ul>
              <Link href="/resources" className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-white text-[#2F855A] rounded-full font-semibold hover:shadow-xl transition-all">
                Learn More
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = birdsData.map((bird) => ({
    params: { id: bird.id },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<BirdDetailProps> = async ({ params }) => {
  const bird = birdsData.find((b) => b.id === params?.id) || null;

  return {
    props: {
      bird,
    },
  };
};