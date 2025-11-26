import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout title="About Us - Bird Atlas" description="Learn about our mission to promote environmental awareness and bird conservation through 3D technology.">
      {/* Header */}
      <section className="bg-greenPrimary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">About Bird Atlas</h1>
          <p className="text-xl max-w-3xl mx-auto">
            A platform dedicated to environmental awareness and bird conservation through innovative 3D technology
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-cream p-8 rounded-lg">
              <h2 className="text-3xl font-serif font-bold mb-4">Our Mission</h2>
              <p className="text-warmGray leading-relaxed">
                Bird Atlas conducts interdisciplinary research for the conservation of avian species and their natural habitats. 
                We work to generate environmental awareness using innovative 3D visualization strategies, making bird conservation 
                accessible and engaging for all.
              </p>
            </div>

            <div className="bg-greenLight/20 p-8 rounded-lg">
              <h2 className="text-3xl font-serif font-bold mb-4">Our Vision</h2>
              <p className="text-warmGray leading-relaxed">
                We envision a world where every person understands and values biodiversity. Through our interactive 3D bird models, 
                we aim to bridge the gap between scientific knowledge and public awareness, inspiring action for environmental protection 
                and sustainable development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">What We Do</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-greenPrimary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                🔬
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Research</h3>
              <p className="text-warmGray text-sm">Interdisciplinary research for conservation of natural resources and avian biodiversity.</p>
            </div>

            <div className="text-center">
              <div className="bg-greenPrimary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                💡
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Innovation</h3>
              <p className="text-warmGray text-sm">Using cutting-edge 3D technology to create immersive educational experiences.</p>
            </div>

            <div className="text-center">
              <div className="bg-greenPrimary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                📢
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Advocacy</h3>
              <p className="text-warmGray text-sm">Advocating for bird-friendly policies and sustainable development practices.</p>
            </div>

            <div className="text-center">
              <div className="bg-greenPrimary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                🤝
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Community</h3>
              <p className="text-warmGray text-sm">Building a community of bird enthusiasts and conservation advocates.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">Our Goals</h2>
          
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Biodiversity Conservation</h3>
              <p className="text-warmGray">
                Protecting and preserving bird species and their habitats through education, research, and community engagement.
              </p>
            </div>

            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Environmental Education</h3>
              <p className="text-warmGray">
                Promoting environmental literacy through innovative 3D visualization and interactive learning experiences.
              </p>
            </div>

            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Sustainable Development</h3>
              <p className="text-warmGray">
                Advocating for development practices that harmonize human needs with environmental protection.
              </p>
            </div>

            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Community Empowerment</h3>
              <p className="text-warmGray">
                Empowering communities to take action for bird conservation and environmental stewardship.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}