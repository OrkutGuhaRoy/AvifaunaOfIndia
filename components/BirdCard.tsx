import Link from 'next/link';
import Image from 'next/image';
import { Bird } from '@/types/bird';

interface BirdCardProps {
  bird: Bird;
}

export default function BirdCard({ bird }: BirdCardProps) {
  return (
    <Link href={`/birds/${bird.id}`}>
      <div className="card-avian overflow-hidden group cursor-pointer transform hover:scale-[1.02] transition-all duration-300">
        <div className="relative h-64 bg-gradient-to-br from-[#2F855A]/10 to-[#2C5282]/10 overflow-hidden">
          {bird.thumbnail ? (
            <Image
              src={bird.thumbnail}
              alt={bird.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-8xl">
              🦜
            </div>
          )}
          
          {/* Conservation Status Badge */}
          {bird.conservationStatus && (
            <div className="absolute top-3 right-3">
              {bird.conservationStatus === 'Critically Endangered' && (
                <span className="badge-status bg-red-600 text-white shadow-lg">
                  🔴 Critically Endangered
                </span>
              )}
              {bird.conservationStatus === 'Vulnerable' && (
                <span className="badge-status bg-orange-500 text-white shadow-lg">
                  🟠 Vulnerable
                </span>
              )}
              {bird.conservationStatus === 'Least Concern' && (
                <span className="badge-status bg-green-600 text-white shadow-lg">
                  🟢 LC
                </span>
              )}
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View in 3D
              </div>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold text-charcoal mb-2 group-hover:text-[#2F855A] transition-colors">
            {bird.name}
          </h3>
          <p className="text-sm italic text-muted mb-3">{bird.scientificName}</p>
          <p className="text-charcoal text-sm line-clamp-2 leading-relaxed">
            {bird.shortDescription}
          </p>
        </div>
      </div>
    </Link>
  );
}