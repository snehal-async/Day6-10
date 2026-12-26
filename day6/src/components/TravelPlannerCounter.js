'use client';

import { useState } from 'react';
import { Minus, Plus, RotateCcw, CalendarDays } from 'lucide-react';

export default function TravelPlannerCounter({
  label = 'Trip Days',
  initialValue = 5,
  min = 1,
  max = 21,
  helperText = 'Adjust your ideal pace to sketch a calm itinerary.',
}) {
  const [days, setDays] = useState(initialValue);

  const decrement = () => setDays((prev) => Math.max(min, prev - 1));
  const increment = () => setDays((prev) => Math.min(max, prev + 1));
  const reset = () => setDays(initialValue);

  const paceLabel =
    days <= 3 ? 'Long weekend escape' : days <= 7 ? 'Balanced slow journey' : 'Deep immersion trip';

  return (
    <div className="bg-cream-deep border border-sand rounded-2xl p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest">
            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
            Interactive Planner
          </p>
          <h3 className="font-serif text-xl text-charcoal mt-1">{label}</h3>
        </div>
        <button
          type="button"
          onClick={reset}
          aria-label={`Reset ${label.toLowerCase()} to ${initialValue}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-forest transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <p className="text-sm text-muted leading-relaxed mb-5">{helperText}</p>

      <div className="flex items-center justify-between bg-white border border-sand rounded-xl px-4 py-3">
        <button
          type="button"
          onClick={decrement}
          disabled={days <= min}
          aria-label="Decrease days"
          className="w-9 h-9 rounded-full border border-sand flex items-center justify-center text-charcoal hover:bg-cream-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Minus className="w-4 h-4" />
        </button>

        <div className="text-center">
          <span
            className="font-serif text-3xl text-charcoal tabular-nums"
            aria-live="polite"
          >
            {days}
          </span>
          <span className="block text-xs text-muted mt-0.5">
            {days === 1 ? 'day' : 'days'} &middot; {paceLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={increment}
          disabled={days >= max}
          aria-label="Increase days"
          className="w-9 h-9 rounded-full border border-sand flex items-center justify-center text-charcoal hover:bg-cream-deep disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
