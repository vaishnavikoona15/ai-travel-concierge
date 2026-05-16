'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const INTERESTS = [
  '🎌 Anime', '🍜 Food', '📸 Photography', '🌿 Nature', '🛍️ Shopping',
  '🌙 Nightlife', '🕌 Spiritual', '☕ Cafe Hopping', '💎 Luxury', '🎒 Backpacking'
];

const TRAVEL_STYLES = [
  { value: 'backpacker', label: '🎒 Backpacker' },
  { value: 'budget', label: '💰 Budget' },
  { value: 'mid-range', label: '✈️ Mid-Range' },
  { value: 'luxury', label: '💎 Luxury' },
];

export default function Home() {
  const router = useRouter();
  const [form, setForm] = useState({
    destination: '',
    duration_days: 5,
    budget: '',
    currency: 'INR',
    travel_style: 'mid-range',
    interests: [] as string[],
  });
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest: string) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async () => {
    if (!form.destination || !form.budget || form.interests.length === 0) {
      alert('Please fill in destination, budget, and select at least one interest.');
      return;
    }
    setLoading(true);
    try {
      const tripRes = await fetch('http://localhost:8000/trips/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, budget: parseFloat(form.budget) }),
      });
      const trip = await tripRes.json();
      const itinRes = await fetch(`http://localhost:8000/itinerary/generate/${trip.id}`, {
        method: 'POST',
      });
      const result = await itinRes.json();
      localStorage.setItem('travel_result', JSON.stringify(result));
      router.push('/results');
    } catch (err) {
      alert('Something went wrong. Make sure the backend is running.');
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden" style={{ fontFamily: "'Sora', sans-serif" }}>

      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80"
          alt="Travel background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(135deg, rgba(10,10,40,0.92) 0%, rgba(15,30,60,0.88) 50%, rgba(10,10,40,0.92) 100%)'
        }} />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      {/* Nav */}
      <nav className="relative z-10 px-8 py-5 flex items-center justify-between" style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        backdropFilter: 'blur(12px)',
        background: 'rgba(10,10,40,0.3)'
      }}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
            ✈️
          </div>
          <span className="text-white font-bold text-lg tracking-tight">
            Wandr<span style={{ color: '#38bdf8' }}>AI</span>
          </span>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.35)' }}>
            AI-Powered Travel Planning
          </span>
          <div className="px-3 py-1 rounded-full text-xs font-semibold" style={{
            background: 'rgba(56,189,248,0.1)',
            border: '1px solid rgba(56,189,248,0.3)',
            color: '#38bdf8'
          }}>
            Beta
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 pt-14 pb-20">

        {/* Hero */}
        <div className="text-center max-w-2xl mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-6" style={{
            background: 'rgba(56,189,248,0.08)',
            border: '1px solid rgba(56,189,248,0.2)',
            color: '#7dd3fc'
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#38bdf8', display: 'inline-block' }} />
            Multi-agent AI · Budget Intelligence · Hidden Gems
          </div>

          <h1 className="text-5xl font-bold text-white leading-tight mb-4" style={{ letterSpacing: '-0.02em' }}>
            Your intelligent<br />
            <span style={{ background: 'linear-gradient(90deg, #38bdf8, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              travel concierge
            </span>
          </h1>

          <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
            Tell us your destination and budget. Our AI agents craft a personalized itinerary,
            optimize every rupee, and surface hidden gems — in seconds.
          </p>
        </div>

        {/* Form Card */}
        <div className="w-full max-w-2xl rounded-2xl p-8 space-y-6" style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(24px)',
          boxShadow: '0 32px 80px rgba(0,0,0,0.5)'
        }}>

          {/* Destination */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Where to?
            </label>
            <input
              type="text"
              placeholder="Japan, Bali, Paris, Santorini..."
              value={form.destination}
              onChange={e => setForm({ ...form, destination: e.target.value })}
              className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                caretColor: '#38bdf8',
              }}
            />
          </div>

          {/* Duration + Budget */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Duration
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={form.duration_days}
                  onChange={e => setForm({ ...form, duration_days: parseInt(e.target.value) })}
                  className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>days</span>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Budget (₹)
              </label>
              <input
                type="number"
                placeholder="150000"
                value={form.budget}
                onChange={e => setForm({ ...form, budget: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-white text-sm outline-none"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              />
            </div>
          </div>

          {/* Travel Style */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Travel Style
            </label>
            <div className="grid grid-cols-4 gap-2">
              {TRAVEL_STYLES.map(style => (
                <button
                  key={style.value}
                  onClick={() => setForm({ ...form, travel_style: style.value })}
                  className="py-2 px-2 rounded-xl text-xs font-medium transition-all"
                  style={{
                    background: form.travel_style === style.value ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
                    border: form.travel_style === style.value ? '1px solid rgba(56,189,248,0.5)' : '1px solid rgba(255,255,255,0.08)',
                    color: form.travel_style === style.value ? '#38bdf8' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  {style.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>
              Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map(interest => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                  style={{
                    background: form.interests.includes(interest) ? 'rgba(56,189,248,0.15)' : 'rgba(255,255,255,0.04)',
                    border: form.interests.includes(interest) ? '1px solid rgba(56,189,248,0.5)' : '1px solid rgba(255,255,255,0.08)',
                    color: form.interests.includes(interest) ? '#38bdf8' : 'rgba(255,255,255,0.45)',
                  }}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full py-4 rounded-xl font-bold text-sm tracking-wide transition-all"
            style={{
              background: loading ? 'rgba(56,189,248,0.3)' : 'linear-gradient(135deg, #0ea5e9, #6366f1)',
              color: 'white',
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
              boxShadow: loading ? 'none' : '0 8px 32px rgba(14,165,233,0.35)',
              letterSpacing: '0.05em'
            }}
          >
            {loading ? '✦ AI agents are crafting your trip...' : 'Plan My Trip →'}
          </button>

          <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Powered by GPT-4o · LangGraph · Budget Intelligence Agent
          </p>
        </div>

        {/* Stats */}
        <div className="flex gap-12 mt-10">
          {[
            { label: 'Trips Planned', value: '2,400+' },
            { label: 'Avg. Savings', value: '28%' },
            { label: 'Cities Covered', value: '190+' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <div className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}