import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: '#F4F1EA', borderTop: '1px solid #D1D5DB', padding: '3rem 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        
        {/* Main Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '2rem' }}>
          
          {/* Column 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '16px', background: 'linear-gradient(to bottom right, #2F855A, #2C5282)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <span style={{ fontSize: '1.5rem' }}>🦜</span>
              </div>
              <div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.25rem', fontWeight: 'bold', color: '#000000', margin: 0 }}>
                  Delhi Greens
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: 0 }}>
                  Digital Bird Museum
                </p>
              </div>
            </div>
            <p style={{ color: '#374151', fontSize: '0.875rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
              Discover and explore diverse bird species through interactive 3D models. Promoting environmental awareness and conservation.
            </p>
            
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '2px solid #D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#374151' }}>
                <span style={{ fontSize: '1.25rem' }}>f</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '2px solid #D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#374151' }}>
                <span style={{ fontSize: '1.25rem' }}>𝕏</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#FFFFFF', border: '2px solid #D1D5DB', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', color: '#374151' }}>
                <span style={{ fontSize: '1.25rem' }}>📷</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 style={{ color: '#000000', fontWeight: '600', fontSize: '1rem', marginBottom: '1rem' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link href="/about" style={{ color: '#374151', fontSize: '0.875rem', textDecoration: 'none' }}>About</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link href="/birds" style={{ color: '#374151', fontSize: '0.875rem', textDecoration: 'none' }}>Explore Birds</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link href="/resources" style={{ color: '#374151', fontSize: '0.875rem', textDecoration: 'none' }}>Resources</Link>
              </li>
              <li style={{ marginBottom: '0.5rem' }}>
                <Link href="/contact" style={{ color: '#374151', fontSize: '0.875rem', textDecoration: 'none' }}>Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 style={{ color: '#000000', fontWeight: '600', fontSize: '1rem', marginBottom: '1rem' }}>
              Contact Us
            </h4>
            <div style={{ fontSize: '0.875rem' }}>
              <p style={{ color: '#374151', marginBottom: '0.75rem' }}>
                <strong style={{ color: '#000000' }}>Email:</strong> contact@birdatlas.org
              </p>
              <p style={{ color: '#374151' }}>
                <strong style={{ color: '#000000' }}>Phone:</strong> +91-8586-924-429
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid #D1D5DB', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', color: '#374151', margin: '0 0 0.5rem 0' }}>
            © {currentYear} Delhi Greens. All Rights Reserved.
          </p>
          <p style={{ fontSize: '0.75rem', color: '#6B7280', margin: 0 }}>
            Inspired by environmental conservation and sustainable development 🌿
          </p>
        </div>
      </div>
    </footer>
  );
}