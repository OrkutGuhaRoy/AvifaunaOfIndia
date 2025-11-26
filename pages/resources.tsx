import Layout from '@/components/Layout';

interface Resource {
  title: string;
  description: string;
  type: string;
  link: string;
}

export default function Resources() {
  const resources: Resource[] = [
    {
      title: 'Bird Identification Guide',
      description: 'A comprehensive guide to identifying common bird species in India.',
      type: 'PDF',
      link: '#',
    },
    {
      title: 'Conservation Best Practices',
      description: 'Learn about effective strategies for bird habitat conservation.',
      type: 'PDF',
      link: '#',
    },
    {
      title: 'Citizen Science Toolkit',
      description: 'Tools and guidelines for participating in bird monitoring projects.',
      type: 'PDF',
      link: '#',
    },
    {
      title: 'Bird-Friendly Gardening',
      description: 'Create a garden that attracts and supports local bird populations.',
      type: 'Guide',
      link: '#',
    },
    {
      title: 'Educational Posters',
      description: 'Downloadable posters for schools and community centers.',
      type: 'Images',
      link: '#',
    },
    {
      title: 'Research Publications',
      description: 'Access our latest research papers on avian conservation.',
      type: 'Articles',
      link: '#',
    },
  ];

  return (
    <Layout title="Resources - Bird Atlas" description="Access educational materials, guides, and tools for bird conservation and environmental awareness.">
      {/* Header */}
      <section className="bg-greenPrimary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">Resources</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Access our collection of educational materials, conservation guides, and research publications
          </p>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-serif font-bold text-greenPrimary">{resource.title}</h3>
                  <span className="bg-greenLight text-greenPrimary text-xs font-semibold px-3 py-1 rounded-full">
                    {resource.type}
                  </span>
                </div>
                <p className="text-warmGray mb-4">{resource.description}</p>
                <a 
                  href={resource.link} 
                  className="text-greenPrimary font-semibold hover:underline inline-flex items-center"
                >
                  Download →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Resources */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <h2 className="text-4xl font-serif font-bold text-center mb-12">Additional Resources</h2>
          
          <div className="space-y-6">
            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Useful Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-greenPrimary hover:underline">BirdLife International</a></li>
                <li><a href="#" className="text-greenPrimary hover:underline">eBird India</a></li>
                <li><a href="#" className="text-greenPrimary hover:underline">Bombay Natural History Society</a></li>
                <li><a href="#" className="text-greenPrimary hover:underline">Wildlife Institute of India</a></li>
              </ul>
            </div>

            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Educational Programs</h3>
              <p className="text-warmGray">
                We offer workshops, webinars, and field trips for schools and community groups. 
                Contact us to learn more about our educational programs.
              </p>
            </div>

            <div className="border-l-4 border-greenPrimary pl-6">
              <h3 className="text-2xl font-serif font-bold mb-2">Volunteer Opportunities</h3>
              <p className="text-warmGray">
                Join our conservation efforts! We welcome volunteers for bird monitoring, 
                habitat restoration, and community outreach activities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}