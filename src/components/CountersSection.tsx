import React from 'react';
import { STATS_COUNTERS } from '../data/fritamData';

export const CountersSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-slate-900 via-[#3a7116] to-[#4B8F1D] text-white relative overflow-hidden">
      {/* Decorative Shimmer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,130,32,0.25),transparent_50%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {STATS_COUNTERS.map((counter, idx) => (
            <div key={idx} className="text-center pt-6 sm:pt-0 sm:px-4 space-y-2 group">
              <div className="text-4xl sm:text-5xl md:text-6xl font-black text-white group-hover:scale-110 transition-transform duration-300 tracking-tight">
                <span className="text-[#F58220] group-hover:text-white transition-colors">{counter.number}</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-slate-100">
                {counter.label}
              </h3>
              <p className="text-xs text-slate-200 font-medium">
                {counter.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
