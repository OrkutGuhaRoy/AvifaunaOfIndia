import Layout from '@/components/Layout';
import Link from 'next/link';
import Image from 'next/image';
import IndiaMap from '@/components/IndiaMap';
import birdsData from '@/data/birds.json';

export default function Home() {
  const featuredBird = birdsData.find((bird: any) => bird.id === 'himalayan-monal') || birdsData[0];
  
  return (
    <Layout 
      title="Delhi Greens - Digital Bird Museum" 
      description="Explore India's magnificent bird species through interactive 3D models and immersive experiences."
    >
      {/* Hero Section with Banner */}
      <section className="relative h-screen min-h-[600px] overflow-hidden">
        {/* Banner Image */}
        <Image
          src="/images/Hero.png"
          alt="Bird Atlas Hero"
          fill
          priority
          className="object-cover"
          quality={90}
        />
        
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/30"></div>
        
        {/* Content - Only Buttons */}
        <div className="container-avian relative z-10 h-full flex items-end justify-center pb-27 md:pb-40">
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/birds" className="btn-primary text-lg px-8 py-4 shadow-2xl hover:shadow-3xl">
              <span>Explore Collection</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/about" className="btn-secondary text-lg px-8 py-4 bg-white/90 backdrop-blur-sm text-[#2F855A] hover:bg-white hover:text-[#276749] shadow-2xl transition-all">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Main Layout: Map + Featured Bird */}
      <section className="container-avian py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left: Interactive India Map */}
          <div className="order-2 lg:order-1">
            <div className="lg:sticky lg:top-24">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6" style={{ color: '#1A202C' }}>
                Browse by State
              </h2>
              <p className="text-lg mb-6" style={{ color: '#6B7280' }}>
                Explore birds across different states of India. Click on any state to discover its unique avian species.
              </p>
              <IndiaMap />
            </div>
          </div>

          {/* Right: Spotlight Bird Card */}
          <div className="order-1 lg:order-2">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-[#2F855A]/10 text-[#2F855A] rounded-full text-sm font-semibold mb-4">
                ✨ Featured Species
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold" style={{ color: '#1A202C' }}>
                Spotlight: {featuredBird.name}
              </h2>
            </div>

            <div className="card-avian overflow-hidden group">
              {/* Image */}
              <div className="relative h-96 bg-gradient-to-br from-[#2F855A]/10 to-[#2C5282]/10">
                {featuredBird.thumbnail ? (
                  <Image
                    src={featuredBird.thumbnail}
                    alt={featuredBird.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-9xl">
                    🦚
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className={`badge-status text-white ${
                    featuredBird.conservationStatus === 'Critically Endangered' ? 'bg-red-600' :
                    featuredBird.conservationStatus === 'Vulnerable' ? 'bg-orange-500' :
                    'bg-green-600'
                  }`}>
                    {featuredBird.conservationStatus}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold mb-2" style={{ color: '#1A202C' }}>
                  {featuredBird.name}
                </h3>
                <p className="italic mb-4" style={{ color: '#6B7280' }}>{featuredBird.scientificName}</p>
                <p className="leading-relaxed mb-6" style={{ color: '#374151' }}>
                  {featuredBird.shortDescription}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-[#F4F1EA] rounded-xl">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#2F855A]">70cm</div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>Length</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#2F855A]">2kg</div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>Weight</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#2F855A]">15yr</div>
                    <div className="text-xs" style={{ color: '#6B7280' }}>Lifespan</div>
                  </div>
                </div>

                <Link href={`/birds/${featuredBird.id}`} className="btn-primary w-full justify-center text-center">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                  <span>View in 3D</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-gradient-to-br from-[#2F855A] to-[#2C5282] text-white py-20">
        <div className="container-avian">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              Our Mission
            </h2>
            <p className="text-xl leading-relaxed opacity-90 mb-8">
              To inspire environmental conservation through innovative digital experiences, making India&apos;s extraordinary avian biodiversity accessible to everyone.
            </p>
            <Link href="/about" className="btn-secondary bg-white text-[#2F855A] hover:bg-gray-100">
              Learn About Us
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-avian py-20">
        <div className="card-avian p-12 text-center bg-gradient-to-br from-[#F4F1EA] to-white">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4" style={{ color: '#1A202C' }}>
            Start Your Journey
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: '#6B7280' }}>
            Explore our collection of 23 bird species with interactive 3D models and detailed information.
          </p>
          <Link href="/birds" className="btn-primary text-lg px-8 py-4">
            Explore Collection
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </Layout>
  );
}