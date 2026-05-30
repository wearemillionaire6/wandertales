'use client';

import { useState, useEffect } from 'react';
import { Star, MessageSquare, PenTool } from 'lucide-react';

interface Experience {
  id: string;
  name: string;
  destination: string;
  review: string;
  rating: number;
  date: string;
}

const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    name: 'Elena Rostova',
    destination: 'Kyoto, Japan',
    review: 'The morning walk through the Arashiyama cedar paths in the early mist was completely silent and beautiful. Drinking matcha inside the historic tea houses felt like stepping back in time.',
    rating: 5,
    date: 'May 12, 2026'
  },
  {
    id: 'exp-2',
    name: 'Lucas Dubois',
    destination: 'Sahara, Morocco',
    review: 'Watching the dunes change from soft gold to deep crimson as the sun dipped below the Sahara horizon was unforgettable. Drinking mint tea with Bedouin guides was a true highlight.',
    rating: 5,
    date: 'April 28, 2026'
  },
  {
    id: 'exp-3',
    name: 'Sophia Vance',
    destination: 'Amalfi Coast, Italy',
    review: 'Hiking the Path of the Gods was challenging but the views of Positano were breathtaking. Walking through vertical lemon groves and tasting fresh limonata was absolute bliss.',
    rating: 4,
    date: 'May 19, 2026'
  }
];

export function ExperiencesBoard() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [formData, setFormData] = useState({
    name: '',
    destination: '',
    review: '',
    rating: 5
  });

  // Load reviews from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('wandertales_experiences');
      if (stored) {
        try {
          setExperiences(JSON.parse(stored));
        } catch (e) {
          console.error(e);
          setExperiences(DEFAULT_EXPERIENCES);
        }
      } else {
        setExperiences(DEFAULT_EXPERIENCES);
        localStorage.setItem('wandertales_experiences', JSON.stringify(DEFAULT_EXPERIENCES));
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.destination.trim() || !formData.review.trim()) return;

    const newExp: Experience = {
      id: 'exp-' + Date.now(),
      name: formData.name,
      destination: formData.destination,
      review: formData.review,
      rating: formData.rating,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    };

    const updated = [newExp, ...experiences];
    setExperiences(updated);
    if (typeof window !== 'undefined') {
      localStorage.setItem('wandertales_experiences', JSON.stringify(updated));
    }

    setFormData({
      name: '',
      destination: '',
      review: '',
      rating: 5
    });
  };

  return (
    <div className="w-full space-y-12 border-t border-neutral-200 pt-16">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="text-[10px] font-mono tracking-[0.4em] uppercase text-neutral-400 block">
          Chronicle reviews // Traveler community
        </span>
        <h3 className="text-3xl font-light uppercase tracking-tight text-black">
          Traveler Experiences & Diaries
        </h3>
        <p className="text-xs text-neutral-500 font-light font-mono uppercase tracking-wider">
          Share your travel story journals or read experiences from fellow adventurers
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
        
        {/* Submit Review Panel (Left Column) */}
        <div className="lg:col-span-4 bg-neutral-50 border border-neutral-200 p-6 space-y-6">
          <div className="space-y-1 border-b border-neutral-200 pb-3 flex items-center gap-2">
            <PenTool className="h-4 w-4 text-black" />
            <h4 className="text-sm font-mono uppercase tracking-widest text-black font-semibold">
              Write Your Diary
            </h4>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono text-neutral-600">
            <div className="space-y-1.5">
              <label className="uppercase tracking-widest text-[10px] block">Your Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Elena R."
                className="w-full bg-white border border-neutral-200 p-2.5 outline-none focus:border-black text-black"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="uppercase tracking-widest text-[10px] block">Destination visited</label>
              <input
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                placeholder="e.g. Kyoto, Japan"
                className="w-full bg-white border border-neutral-200 p-2.5 outline-none focus:border-black text-black"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="uppercase tracking-widest text-[10px] block">Your Experience Diary</label>
              <textarea
                value={formData.review}
                onChange={(e) => setFormData({ ...formData, review: e.target.value })}
                placeholder="Share the sights, sounds, and silent walks of your voyage..."
                className="w-full bg-white border border-neutral-200 p-2.5 min-h-[100px] outline-none focus:border-black text-black resize-none"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="uppercase tracking-widest text-[10px] block">Rating</label>
              <div className="flex gap-2 items-center">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFormData({ ...formData, rating: val })}
                    className="p-1 cursor-pointer transition-all"
                  >
                    <Star
                      className={`h-5 w-5 ${
                        val <= formData.rating ? 'fill-black text-black' : 'text-neutral-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white hover:bg-neutral-800 py-3 mt-4 text-[10px] uppercase tracking-widest font-semibold cursor-pointer transition-colors"
            >
              Publish Story Entry
            </button>
          </form>
        </div>

        {/* Reviews Grid (Right Column) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3 text-neutral-400">
            <MessageSquare className="h-4 w-4 text-black" />
            <span className="text-[10px] font-mono uppercase tracking-widest">
              Community Chronicles Archive ({experiences.length})
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="border border-neutral-200 p-6 bg-white space-y-4 hover:border-black transition-all flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Rating & Date */}
                  <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-3 w-3 ${
                            star <= exp.rating ? 'fill-black text-black' : 'text-neutral-200'
                          }`}
                        />
                      ))}
                    </div>
                    <span>{exp.date}</span>
                  </div>

                  {/* Review Text */}
                  <p className="text-xs text-neutral-600 font-light leading-relaxed italic">
                    &ldquo;{exp.review}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-neutral-100 pt-3 flex justify-between items-center text-[10px] font-mono">
                  <span className="font-semibold text-black uppercase">{exp.name}</span>
                  <span className="text-neutral-400 uppercase tracking-wider">{exp.destination}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
