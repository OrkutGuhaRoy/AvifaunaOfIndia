import Link from 'next/link';
import Image from 'next/image';
import { Bird } from '@/types/bird';

interface BirdCardProps {
  bird: Bird;
}

export default function BirdCard({ bird }: BirdCardProps) {
  return (
    <Link href={`/birds/${bird.id}`}>
      <div className="bg-white rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden group cursor-pointer transform hover:scale-105">
        <div className="relative h-48 bg-gradient-to-br from-greenLight/30 to-greenAccent/20 overflow-hidden">
          {bird.thumbnail ? (
            <Image
              src={bird.thumbnail}
              alt={bird.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              🦜
            </div>
          )}
          
          {/* Conservation Status Badge */}
          {bird.conservationStatus && (
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold">
              {bird.conservationStatus === 'Critically Endangered' && (
                <span className="text-red-600">🔴 Critically Endangered</span>
              )}
              {bird.conservationStatus === 'Vulnerable' && (
                <span className="text-orange-600">🟠 Vulnerable</span>
              )}
              {bird.conservationStatus === 'Least Concern' && (
                <span className="text-green-600">🟢 LC</span>
              )}
            </div>
          )}
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold text-greenPrimary mb-2 group-hover:text-greenSecondary transition-colors">
            {bird.name}
          </h3>
          <p className="text-sm italic text-gray-600 mb-3">{bird.scientificName}</p>
          <p className="text-warmGray text-sm line-clamp-3 leading-relaxed">{bird.shortDescription}</p>
          
          <div className="mt-4 inline-flex items-center text-greenPrimary font-semibold text-sm group-hover:underline">
            <span>View 3D Model</span>
            <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}