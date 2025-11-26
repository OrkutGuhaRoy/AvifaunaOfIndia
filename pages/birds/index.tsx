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
    <Layout title="Explore Birds - Bird Atlas" description="Browse our collection of 3D bird models and learn about diverse avian species.">
      {/* Header */}
      <section className="bg-gradient-to-r from-greenPrimary to-greenSecondary text-white py-16">
        <div className="container-custom">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-4 text-white">Explore Birds</h1>
          <p className="text-xl max-w-2xl">
            Discover our collection of interactive 3D bird models. Click on any bird to view its detailed 3D model and learn more.
          </p>
        </div>
      </section>

      {/* Birds Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {birds.map((bird) => (
              <BirdCard key={bird.id} bird={bird} />
            ))}
          </div>

          {birds.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-warmGray">No birds found. Check back soon for more species!</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-greenPrimary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-serif font-bold mb-4 text-white">Want to Learn More?</h2>
          <p className="text-lg mb-6">
            Explore our resources section for downloadable guides, conservation tips, and educational materials.
          </p>
          <a href="/resources" className="btn-primary bg-white text-greenPrimary hover:bg-greenLight inline-block">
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