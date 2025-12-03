import Layout from '@/components/Layout';
import BirdCard from '@/components/BirdCard';
import birdsData from '@/data/birds.json';
import { Bird } from '@/types/bird';
import { GetStaticProps } from 'next';

interface BirdsPageProps {
  birds: Bird[];
}

export default function BirdsIndex({ birds }: BirdsPageProps) {
  return (
    <Layout title="Explore Birds - Avian India" description="Browse our collection of 3D bird models and learn about diverse avian species.">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#F9F8F2] to-white py-16 border-b border-[#E2E8F0]">
        <div className="container-avian">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-charcoal mb-4">
              Explore Our Collection
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Discover {birds.length} species of India's magnificent birds through interactive 3D models. Click any bird to explore detailed information and view in immersive 3D.
            </p>
          </div>
        </div>
      </section>

      {/* Birds Grid */}
      <section className="container-avian py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {birds.map((bird) => (
            <BirdCard key={bird.id} bird={bird} />
          ))}
        </div>

        {birds.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-muted">No birds found. Check back soon for more species!</p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16 border-t border-[#E2E8F0]">
        <div className="container-avian text-center">
          <h2 className="text-3xl font-serif font-bold text-charcoal mb-4">
            Want to Learn More?
          </h2>
          <p className="text-lg text-muted mb-6 max-w-2xl mx-auto">
            Explore our resources section for downloadable guides, conservation tips, and educational materials.
          </p>
          <a href="/resources" className="btn-primary">
            View Resources
          </a>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<BirdsPageProps> = async () => {
  return {
    props: {
      birds: birdsData as Bird[],
    },
  };
};