import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

const MapContainer = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const Marker = dynamic(
  () => import('react-leaflet').then((mod) => mod.Marker),
  { ssr: false }
);

const Popup = dynamic(
  () => import('react-leaflet').then((mod) => mod.Popup),
  { ssr: false }
);

interface BirdLocation {
  state: string;
  position: [number, number];
  bird: {
    id: string;
    name: string;
    scientificName: string;
    status: string;
  };
}

const birdLocations: BirdLocation[] = [
  { state: 'Andhra Pradesh', position: [15.9129, 79.7400], bird: { id: 'rose-ringed-parakeet', name: 'Rose-ringed Parakeet', scientificName: 'Psittacula krameri', status: 'Least Concern' } },
  { state: 'Arunachal Pradesh', position: [28.2180, 94.7278], bird: { id: 'great-hornbill', name: 'Great Hornbill', scientificName: 'Buceros bicornis', status: 'Vulnerable' } },
  { state: 'Assam', position: [26.2006, 92.9376], bird: { id: 'white-winged-wood-duck', name: 'White-winged Wood Duck', scientificName: 'Asarcornis scutulata', status: 'Endangered' } },
  { state: 'Bihar', position: [25.0961, 85.3131], bird: { id: 'house-sparrow', name: 'House Sparrow', scientificName: 'Passer domesticus', status: 'Least Concern' } },
  { state: 'Chhattisgarh', position: [21.2787, 81.8661], bird: { id: 'common-hill-myna', name: 'Hill Myna', scientificName: 'Gracula religiosa', status: 'Least Concern' } },
  { state: 'Goa', position: [15.2993, 74.1240], bird: { id: 'flame-throated-bulbul', name: 'Flame-throated Bulbul', scientificName: 'Pycnonotus gularis', status: 'Least Concern' } },
  { state: 'Gujarat', position: [22.2587, 71.1924], bird: { id: 'greater-flamingo', name: 'Greater Flamingo', scientificName: 'Phoenicopterus roseus', status: 'Least Concern' } },
  { state: 'Haryana', position: [29.0588, 76.0856], bird: { id: 'black-francolin', name: 'Black Francolin', scientificName: 'Francolinus francolinus', status: 'Least Concern' } },
  { state: 'Himachal Pradesh', position: [31.1048, 77.1734], bird: { id: 'western-tragopan', name: 'Western Tragopan', scientificName: 'Tragopan melanocephalus', status: 'Vulnerable' } },
  { state: 'Jharkhand', position: [23.6102, 85.2799], bird: { id: 'asian-koel', name: 'Asian Koel', scientificName: 'Eudynamys scolopacea', status: 'Least Concern' } },
  { state: 'Karnataka', position: [15.3173, 75.7139], bird: { id: 'indian-roller', name: 'Indian Roller', scientificName: 'Coracias benghalensis', status: 'Least Concern' } },
  { state: 'Kerala', position: [10.8505, 76.2711], bird: { id: 'great-hornbill', name: 'Great Indian Hornbill', scientificName: 'Buceros bicornis', status: 'Vulnerable' } },
  { state: 'Madhya Pradesh', position: [22.9734, 78.6569], bird: { id: 'indian-paradise-flycatcher', name: 'Indian Paradise Flycatcher', scientificName: 'Terpsiphone paradisi', status: 'Least Concern' } },
  { state: 'Maharashtra', position: [19.7515, 75.7139], bird: { id: 'yellow-footed-green-pigeon', name: 'Yellow-footed Green Pigeon', scientificName: 'Treron phoenicoptera', status: 'Least Concern' } },
  { state: 'Manipur', position: [24.6637, 93.9063], bird: { id: 'humes-pheasant', name: "Mrs. Hume's Pheasant", scientificName: 'Syrmaticus humiae', status: 'Vulnerable' } },
  { state: 'Meghalaya', position: [25.4670, 91.3662], bird: { id: 'common-hill-myna', name: 'Hill Myna', scientificName: 'Gracula religiosa', status: 'Least Concern' } },
  { state: 'Mizoram', position: [23.1645, 92.9376], bird: { id: 'humes-pheasant', name: "Mrs. Hume's Pheasant", scientificName: 'Syrmaticus humiae', status: 'Vulnerable' } },
  { state: 'Nagaland', position: [26.1584, 94.5624], bird: { id: 'blyths-tragopan', name: "Blyth's Tragopan", scientificName: 'Tragopan blythii', status: 'Vulnerable' } },
  { state: 'Odisha', position: [20.9517, 85.0985], bird: { id: 'indian-roller', name: 'Indian Roller', scientificName: 'Coracias benghalensis', status: 'Least Concern' } },
  { state: 'Punjab', position: [31.1471, 75.3412], bird: { id: 'northern-goshawk', name: 'Northern Goshawk', scientificName: 'Accipiter gentilis', status: 'Least Concern' } },
  { state: 'Rajasthan', position: [27.0238, 74.2179], bird: { id: 'great-indian-bustard', name: 'Great Indian Bustard', scientificName: 'Ardeotis nigriceps', status: 'Critically Endangered' } },
  { state: 'Sikkim', position: [27.5330, 88.5122], bird: { id: 'blood-pheasant', name: 'Blood Pheasant', scientificName: 'Ithaginis cruentus', status: 'Least Concern' } },
  { state: 'Tamil Nadu', position: [11.1271, 78.6569], bird: { id: 'emerald-dove', name: 'Emerald Dove', scientificName: 'Chalcophaps indica', status: 'Least Concern' } },
  { state: 'Telangana', position: [18.1124, 79.0193], bird: { id: 'indian-roller', name: 'Indian Roller', scientificName: 'Coracias benghalensis', status: 'Least Concern' } },
  { state: 'Tripura', position: [23.9408, 91.9882], bird: { id: 'green-imperial-pigeon', name: 'Green Imperial Pigeon', scientificName: 'Ducula aenea', status: 'Least Concern' } },
  { state: 'Uttar Pradesh', position: [26.8467, 80.9462], bird: { id: 'sarus-crane', name: 'Sarus Crane', scientificName: 'Grus antigone', status: 'Vulnerable' } },
  { state: 'Uttarakhand', position: [30.0668, 79.0193], bird: { id: 'himalayan-monal', name: 'Himalayan Monal', scientificName: 'Lophophorus impejanus', status: 'Least Concern' } },
  { state: 'West Bengal', position: [22.9868, 87.8550], bird: { id: 'white-throated-kingfisher', name: 'White-throated Kingfisher', scientificName: 'Halcyon smyrnensis', status: 'Least Concern' } }
];

export default function IndiaMap() {
  const [isMounted, setIsMounted] = useState(false);
  const [birdIcons, setBirdIcons] = useState<Record<string, any>>({});
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const loadIcons = async () => {
      try {
        const L = (await import('leaflet')).default;
        
        const icons: Record<string, any> = {};
        birdLocations.forEach((location) => {
          icons[location.state] = L.divIcon({
            className: 'custom-bird-marker',
            html: `
              <div style="
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: white;
                border: 3px solid #2F855A;
                box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 24px;
              ">🦜</div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40],
            popupAnchor: [0, -40],
          });
        });
        
        setBirdIcons(icons);
        setIsReady(true);
      } catch (error) {
        console.error('Error loading icons:', error);
      }
    };
    
    loadIcons();
  }, []);

  if (!isMounted || !isReady) {
    return (
      <div className="w-full h-[500px] bg-white rounded-2xl shadow-avian-lg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2F855A] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#2F855A] font-semibold">Loading Map...</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Critically Endangered': return 'bg-red-600';
      case 'Endangered': return 'bg-orange-600';
      case 'Vulnerable': return 'bg-orange-500';
      case 'Least Concern': return 'bg-green-600';
      default: return 'bg-gray-600';
    }
  };

  return (
    <div className="relative">
      <div className="bg-white rounded-2xl shadow-avian-lg overflow-hidden border border-gray-200">
        <MapContainer
          center={[20.5937, 78.9629]}
          zoom={5}
          style={{ height: '500px', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {birdLocations.map((location, index) => {
            const icon = birdIcons[location.state];
            if (!icon) return null;
            
            return (
              <Marker 
                key={index} 
                position={location.position}
                icon={icon}
              >
                <Popup>
                  <div className="p-3 min-w-[220px]">
                    <div className="mb-3">
                      <h3 className="font-serif font-bold text-base mb-1" style={{ color: '#1A202C' }}>
                        {location.state}
                      </h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs text-white ${getStatusColor(location.bird.status)}`}>
                        {location.bird.status}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <h4 className="font-semibold text-sm" style={{ color: '#1A202C' }}>
                        {location.bird.name}
                      </h4>
                      <p className="text-xs italic" style={{ color: '#6B7280' }}>
                        {location.bird.scientificName}
                      </p>
                    </div>
                    
                    <Link
                      href={`/birds/${location.bird.id}`}
                      className="block text-sm px-3 py-2 bg-[#2F855A] text-white rounded-lg hover:bg-[#276749] transition-colors text-center font-medium"
                    >
                      View Details →
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Map Instructions & Legend */}
      <div className="mt-4 p-4 bg-[#F4F1EA] rounded-xl">
        <div className="flex items-center gap-2 text-sm mb-3" style={{ color: '#6B7280' }}>
          <svg className="w-5 h-5 text-[#2F855A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium">Click on markers to explore state birds across India</span>
        </div>
        
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-red-600 rounded-full"></span>
            <span style={{ color: '#6B7280' }}>Critically Endangered</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-orange-600 rounded-full"></span>
            <span style={{ color: '#6B7280' }}>Endangered</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-orange-500 rounded-full"></span>
            <span style={{ color: '#6B7280' }}>Vulnerable</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-600 rounded-full"></span>
            <span style={{ color: '#6B7280' }}>Least Concern</span>
          </div>
        </div>
      </div>
    </div>
  );
}
