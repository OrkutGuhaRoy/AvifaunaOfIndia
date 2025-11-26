import Layout from '@/components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout title="Delhi Greens - Discover Birds in 3D" description="Explore the fascinating world of birds through interactive 3D models and detailed information.">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center bg-gradient-to-br from-greenPrimary via-greenSecondary to-greenAccent overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 text-9xl">🌿</div>
          <div className="absolute bottom-20 right-10 text-9xl">🦜</div>
          <div className="absolute top-40 right-20 text-7xl">🍃</div>
        </div>
        
        <div className="container-custom relative z-10 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white">
            Discover the Birds of India
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Explore our interactive 3D bird atlas and learn about diverse avian species through immersive technology
          </p>
          <Link href="/birds" className="inline-block bg-white text-greenPrimary px-8 py-4 rounded-lg font-bold text-lg hover:bg-greenLight transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            Explore Birds
          </Link>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Mission</h2>
            <p className="text-lg leading-relaxed mb-8">
              Bird Atlas is dedicated to promoting environmental awareness and conservation through innovative technology. 
              By bringing birds to life in 3D, we aim to inspire a deeper appreciation for biodiversity and the urgent need 
              to protect our natural heritage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-20 h-20 bg-greenPrimary rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                🔬
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Research</h3>
              <p className="text-warmGray">Conducting interdisciplinary research for conservation of avian species and their habitats.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-greenPrimary rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                📚
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Education</h3>
              <p className="text-warmGray">Generating environmental awareness using innovative 3D visualization strategies.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-greenPrimary rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                🌱
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Conservation</h3>
              <p className="text-warmGray">Supporting community-based bird and habitat protection initiatives.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-12">Why 3D Bird Models?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">Interactive Learning</h3>
              <p className="text-warmGray mb-6 leading-relaxed">
                Our 3D models allow you to examine birds from every angle, understanding their unique features, 
                plumage patterns, and anatomical characteristics in unprecedented detail.
              </p>
              
              <h3 className="text-2xl font-serif font-bold mb-4">Conservation Awareness</h3>
              <p className="text-warmGray mb-6 leading-relaxed">
                By bringing birds to life digitally, we help people connect with species they might never 
                encounter in the wild, fostering empathy and conservation action.
              </p>
              
              <h3 className="text-2xl font-serif font-bold mb-4">Educational Resource</h3>
              <p className="text-warmGray leading-relaxed">
                Perfect for students, educators, and bird enthusiasts, our platform serves as a comprehensive 
                educational tool for understanding avian biodiversity.
              </p>
            </div>

            <div className="bg-greenLight/20 rounded-lg p-8 text-center">
              <div className="text-9xl mb-4">🦅</div>
              <p className="text-lg italic text-greenPrimary">
                "In every walk with nature, one receives far more than he seeks."
              </p>
              <p className="text-warmGray mt-2">— John Muir</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-greenPrimary text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Ready to Explore?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Start your journey into the fascinating world of birds with our interactive 3D atlas.
          </p>
          <Link href="/birds" className="btn-primary bg-white text-greenPrimary hover:bg-greenLight inline-block">
            View All Birds
          </Link>
        </div>
      </section>
    </Layout>
  );
}