'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useBookingStore } from '@/lib/store';
import { BadgeDollarSign, Sparkles, Compass, CheckCircle2 } from 'lucide-react';

interface Package {
  id: string;
  name: string;
  destination: string;
  price: string;
  duration: string;
  description: string;
  image: string;
  inclusions: string[];
}

const PACKAGES_DATA: Record<string, Package[]> = {
  eco: [
    {
      id: 'sahara-eco',
      name: 'Sahara Nomadic Winds',
      destination: 'Morocco',
      price: '$750',
      duration: '4 Days / 3 Nights',
      description: 'Experience the raw magic of the dunes. Sleep in traditional Bedouin tents under the stars and trek across Erg Chebbi on camel back.',
      image: '/images/sahara_desert.png',
      inclusions: ['Nomadic camp stay', 'Camel desert caravan guide', 'Traditional mint tea & campfire dinners', 'Atlas gate transit']
    },
    {
      id: 'kyoto-eco',
      name: 'Kyoto Zen Wander',
      destination: 'Japan',
      price: '$1,200',
      duration: '5 Days / 4 Nights',
      description: 'A contemplative walk through Kyoto\'s cedar trails and bamboo groves. Focus on mindfulness and historic tea ceremonies.',
      image: '/images/japan_bamboo.png',
      inclusions: ['Local Ryokan homestay', 'Bamboo forest meditation walk', 'Tea ceremony masterclass', 'Kyoto rail pass']
    }
  ],
  mid: [
    {
      id: 'amalfi-mid',
      name: 'Amalfi Lemon Cliffside',
      destination: 'Italy',
      price: '$2,400',
      duration: '6 Days / 5 Nights',
      description: 'Climb Path of the Gods and walk through organic cliffside citrus gardens overlooking Positano\'s turquoise coastal lines.',
      image: '/images/amalfi_coast.png',
      inclusions: ['4-Star cliffside boutique hotel', 'Citrus gardens private tour', 'Coastal boat excursion', 'Itinerary blueprint maps']
    },
    {
      id: 'swiss-mid',
      name: 'Glacial Peak Meditation',
      destination: 'Switzerland',
      price: '$3,100',
      duration: '7 Days / 6 Nights',
      description: 'Walk high winter alpine paths below the Matterhorn peak and unwind in mineral thermal spa chambers facing glacial valleys.',
      image: '/images/swiss_alps.png',
      inclusions: ['Zermatt chalet log cabins', 'Thermal mineral spa access', 'Glacier Express rail ticket', 'Snow shoe trail mapping']
    }
  ],
  luxury: [
    {
      id: 'amalfi-lux',
      name: 'Amalfi Sovereign Retreat',
      destination: 'Italy',
      price: '$6,800',
      duration: '8 Days / 7 Nights',
      description: 'Enjoy ultimate isolation in a private vertical villa. Includes high-end private yacht charters and dinners inside Lemon grove arches.',
      image: '/images/amalfi_coast.png',
      inclusions: ['Private vertical cliffside villa', 'Private yacht coastal cruise', 'Michelin-starred private chef dinners', 'Chauffeur and concierge service']
    },
    {
      id: 'swiss-lux',
      name: 'Alpine Glacial Sanctuary',
      destination: 'Switzerland',
      price: '$8,500',
      duration: '9 Days / 8 Nights',
      description: 'Secluded luxury chalets with personal wellness spas. Scenic private helicopter tours of Matterhorn ridges and luxury private carriages.',
      image: '/images/swiss_alps.png',
      inclusions: ['5-Star grand alpine chalet', 'Private Matterhorn helicopter tour', 'Glacier Express VIP private compartment', 'In-house personal spa therapies']
    }
  ]
};

export function BudgetPackages() {
  const [activeTier, setActiveTier] = useState<'eco' | 'mid' | 'luxury'>('mid');
  const openModalWithPackage = useBookingStore((state) => state.openModalWithPackage);

  const activePackages = PACKAGES_DATA[activeTier];

  return (
    <div className="w-full space-y-12 border-t border-neutral-200 pt-16">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-neutral-400 block">
          Curated Pricing // Budget recommendations
        </span>
        <h3 className="text-3xl font-light uppercase tracking-tight text-black">
          Curate Voyage Packages
        </h3>
        <p className="text-xs text-neutral-500 font-light font-mono uppercase tracking-wider">
          Suggested itineraries matching your style and budget parameters
        </p>
      </div>

      {/* Budget Selector Tabs */}
      <div className="flex justify-center gap-4">
        {[
          { id: 'eco', label: 'Eco / Budget ($500 - $1,500)' },
          { id: 'mid', label: 'Mid-Range Explorer ($1,500 - $4,000)' },
          { id: 'luxury', label: 'Luxury VIP ($4,000+)' }
        ].map((tier) => (
          <button
            key={tier.id}
            onClick={() => setActiveTier(tier.id as any)}
            className={`px-5 py-2 text-xs font-mono uppercase tracking-widest transition-all cursor-pointer border ${
              activeTier === tier.id
                ? 'bg-black text-white border-black'
                : 'bg-white text-black border-neutral-200 hover:border-black'
            }`}
          >
            {tier.label.split(' (')[0]}
            <span className="block text-[9px] text-neutral-400 font-normal mt-0.5">
              {tier.label.includes('(') ? tier.label.split(' (')[1].replace(')', '') : ''}
            </span>
          </button>
        ))}
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {activePackages.map((pkg) => (
          <div
            key={pkg.id}
            className="border border-neutral-200 bg-white hover:border-black transition-all flex flex-col group relative"
          >
            {/* Visual Frame */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 border-b border-neutral-200">
              <Image
                src={pkg.image}
                alt={pkg.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md border border-white/20 text-white px-3 py-1 font-mono text-xs uppercase tracking-widest">
                {pkg.price}
              </div>
              <div className="absolute bottom-4 left-4 bg-white text-black px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest">
                {pkg.duration}
              </div>
            </div>

            {/* Core Info */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                  <Compass className="h-3 w-3 text-black" /> {pkg.destination} // Package Blueprint
                </span>
                <h4 className="text-xl font-serif text-black uppercase leading-tight font-medium">
                  {pkg.name}
                </h4>
                <p className="text-xs text-neutral-500 font-light leading-relaxed">
                  {pkg.description}
                </p>
              </div>

              {/* Inclusions checklist */}
              <div className="space-y-2 pt-2 border-t border-neutral-100">
                <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block">
                  Package Inclusions
                </span>
                <ul className="space-y-1.5 text-xs font-light text-neutral-600">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600 flex-shrink-0" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Request Trigger */}
              <button
                onClick={() => openModalWithPackage(pkg.destination, activeTier)}
                className="w-full bg-black text-white hover:bg-neutral-800 py-3 text-xs font-mono uppercase tracking-[0.2em] font-semibold transition-all cursor-pointer text-center"
              >
                Request Itinerary Package
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
