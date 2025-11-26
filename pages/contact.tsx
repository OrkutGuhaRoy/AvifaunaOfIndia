import { useState, FormEvent, ChangeEvent } from 'react';
import Layout from '@/components/Layout';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Layout title="Contact Us - Bird Atlas" description="Get in touch with us for inquiries, partnerships, or to learn more about our conservation efforts.">
      {/* Header */}
      <section className="bg-greenPrimary text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">
            Contact Us
          </h1>
          <p className="text-xl max-w-3xl mx-auto">
            We'd love to hear from you. Reach out with questions, collaboration
            ideas, or to get involved.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-card">
              <h2 className="text-3xl font-serif font-bold mb-6">
                Send us a Message
              </h2>

              {submitted && (
                <div className="bg-greenLight/30 border border-greenPrimary text-greenPrimary p-4 rounded mb-6">
                  Thank you! Your message has been received. We'll get back to you
                  soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-warmGray font-semibold mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-greenPrimary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-warmGray font-semibold mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-greenPrimary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-warmGray font-semibold mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-greenPrimary"
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-greenPrimary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xl">
                    📍
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Address</h3>
                    <p className="text-warmGray">
                      Bird Atlas Research Center
                      <br />
                      New Delhi - 110009, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-greenPrimary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xl">
                    📧
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-warmGray">contact@birdatlas.org</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-greenPrimary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xl">
                    📞
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <p className="text-warmGray">+91-8586-924-429</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-greenPrimary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white text-xl">
                    🕒
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Office Hours</h3>
                    <p className="text-warmGray">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-greenLight/20 p-6 rounded-lg">
                <h3 className="font-serif font-bold text-xl mb-3">
                  Connect With Us
                </h3>
                <p className="text-warmGray mb-4">
                  Follow us on social media for updates, bird sightings, and
                  conservation news.
                </p>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 bg-greenPrimary rounded-full flex items-center justify-center text-white hover:bg-greenSecondary transition-colors"
                  >
                    f
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-greenPrimary rounded-full flex items-center justify-center text-white hover:bg-greenSecondary transition-colors"
                  >
                    t
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-greenPrimary rounded-full flex items-center justify-center text-white hover:bg-greenSecondary transition-colors"
                  >
                    in
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 bg-greenPrimary rounded-full flex items-center justify-center text-white hover:bg-greenSecondary transition-colors"
                  >
                    ig
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}