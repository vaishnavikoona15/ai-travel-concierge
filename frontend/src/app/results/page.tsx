'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Results() {
  const router = useRouter();
  const [result, setResult] = useState<any>(null);
  const [activeDay, setActiveDay] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem('travel_result');
    if (!stored) { router.push('/'); return; }
    setResult(JSON.parse(stored));
  }, []);

  if (!result) return (
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center text-white">
      Loading...
    </div>
  );

  const { budget_breakdown, itinerary } = result;

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <nav className="px-8 py-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="text-2xl">✈️</span>
          <span className="text-xl font-bold tracking-tight">
            travel<span className="text-amber-400">AI</span>
          </span>
        </div>
        <button
          onClick={() => router.push('/')}
          className="text-sm text-white/40 hover:text-white transition"
        >
          ← Plan another trip
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-8 py-12 space-y-10">

        {/* Budget Breakdown */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-white/40 mb-4">
            Budget Breakdown
          </h2>
          <div className="grid grid-cols-5 gap-3">
            {['accommodation', 'food', 'transport', 'activities', 'miscellaneous'].map(key => (
              <div key={key} className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="text-xs text-white/40 capitalize mb-1">{key}</div>
                <div className="text-lg font-bold text-amber-400">
                  ₹{budget_breakdown[key].toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          {/* Tips */}
          {budget_breakdown.tips?.length > 0 && (
            <div className="mt-4 space-y-2">
              {budget_breakdown.tips.map((tip: string, i: number) => (
                <div key={i} className="flex gap-3 bg-amber-400/5 border border-amber-400/10 rounded-xl px-4 py-3">
                  <span className="text-amber-400">💡</span>
                  <span className="text-sm text-white/70">{tip}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Itinerary */}
        <div>
          <h2 className="text-xs uppercase tracking-widest text-white/40 mb-4">
            Your Itinerary
          </h2>

          {/* Day Tabs */}
          <div className="flex gap-2 mb-6 flex-wrap">
            {itinerary.map((day: any, i: number) => (
              <button
                key={i}
                onClick={() => setActiveDay(i)}
                className={`px-4 py-2 rounded-full text-sm border transition ${
                  activeDay === i
                    ? 'bg-amber-400 text-black border-amber-400 font-semibold'
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
                }`}
              >
                Day {day.day}
              </button>
            ))}
          </div>

          {/* Active Day */}
          {itinerary[activeDay] && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{itinerary[activeDay].title}</h3>
                <span className="text-sm text-amber-400">
                  Est. ₹{itinerary[activeDay].estimated_cost?.toLocaleString()}
                </span>
              </div>

              {/* Activities */}
              <div className="space-y-3">
                {itinerary[activeDay].activities.map((activity: any, i: number) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-4">
                    <div className="text-xs text-white/30 w-12 shrink-0 pt-1">{activity.time}</div>
                    <div className="flex-1">
                      <div className="font-semibold mb-1">{activity.name}</div>
                      <div className="text-sm text-white/50">{activity.description}</div>
                      {activity.cost > 0 && (
                        <div className="text-xs text-amber-400 mt-1">₹{activity.cost.toLocaleString()}</div>
                      )}
                    </div>
                    <div className={`text-xs px-2 py-1 rounded-full h-fit shrink-0 ${
                      activity.type === 'food' ? 'bg-orange-400/10 text-orange-400' :
                      activity.type === 'transport' ? 'bg-blue-400/10 text-blue-400' :
                      'bg-green-400/10 text-green-400'
                    }`}>
                      {activity.type}
                    </div>
                  </div>
                ))}
              </div>

              {/* Meals */}
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <div className="text-xs uppercase tracking-widest text-white/30 mb-3">Meals</div>
                <div className="space-y-2">
                  {Object.entries(itinerary[activeDay].meals).map(([meal, desc]: [string, any]) => (
                    <div key={meal} className="flex gap-3">
                      <span className="text-xs text-white/30 w-20 capitalize">{meal}</span>
                      <span className="text-sm text-white/70">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Local Tip */}
              {itinerary[activeDay].local_tip && (
                <div className="flex gap-3 bg-amber-400/5 border border-amber-400/20 rounded-xl px-4 py-3">
                  <span>🗺️</span>
                  <span className="text-sm text-white/70">{itinerary[activeDay].local_tip}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}