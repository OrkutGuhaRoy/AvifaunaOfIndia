import { useState } from 'react';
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
  const [showModel, setShowModel] = useState<boolean>(true);

  if (!bird) {
    return (
      <Layout title="Bird Not Found">
        <div className="container-custom section-padding text-center">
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
      title={`${bird.name} - Bird Atlas`} 
      description={`Explore the 3D model and learn about ${bird.name} (${bird.scientificName})`}
    >
      {/* Header */}
      <section className="bg-greenPrimary text-white py-12">
        <div className="container-custom">
          <Link href="/birds" className="text-greenLight hover:text-white mb-4 inline-block">
            ← Back to all birds
          </Link>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">{bird.name}</h1>
          <p className="text-xl italic mt-2">{bird.scientificName}</p>
        </div>
      </section>

      {/* 3D Model Viewer */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-serif font-bold mb-4">Interactive 3D Model</h2>
            <p className="text-warmGray">Rotate, zoom, and pan to explore this bird in detail</p>
          </div>

          {showModel ? (
            <ModelViewer modelPath={bird.modelPath} />
          ) : (
            <div className="w-full h-[500px] flex items-center justify-center bg-greenLight/20 rounded-lg">
              <button 
                onClick={() => setShowModel(true)}
                className="btn-primary"
              >
                Load 3D Model
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bird Information */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-cream p-6 rounded-lg">
              <h3 className="text-xl font-serif font-bold mb-3 text-greenPrimary">Conservation Status</h3>
              <p className="text-warmGray">{bird.conservationStatus}</p>
            </div>

            <div className="bg-cream p-6 rounded-lg">
              <h3 className="text-xl font-serif font-bold mb-3 text-greenPrimary">Scientific Name</h3>
              <p className="text-warmGray italic">{bird.scientificName}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Description</h3>
              <p className="text-warmGray leading-relaxed">{bird.description}</p>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Habitat</h3>
              <p className="text-warmGray leading-relaxed">{bird.habitat}</p>
            </div>
          </div>

          {/* Conservation Message */}
          <div className="mt-12 bg-greenPrimary text-white p-8 rounded-lg">
            <h3 className="text-2xl font-serif font-bold mb-4 text-white">Help Protect This Species</h3>
            <p className="mb-4">
              Every species plays a vital role in maintaining ecological balance. Learn how you can contribute to bird conservation:
            </p>
            <ul className="list-disc list-inside space-y-2">
              <li>Preserve natural habitats and green spaces</li>
              <li>Reduce plastic use and pollution</li>
              <li>Support bird-friendly urban planning</li>
              <li>Participate in citizen science projects</li>
            </ul>
          </div>
        </div>
      </section>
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