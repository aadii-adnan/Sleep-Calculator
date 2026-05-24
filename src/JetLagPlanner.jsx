import React, { useState } from 'react';
import { Plane, Calendar, PlaneTakeoff, PlaneLanding, Sun, MapPin, Coffee, BedDouble } from 'lucide-react';

const TIMEZONES = [
  { label: 'PST (UTC-8)', offset: -8 },
  { label: 'EST (UTC-5)', offset: -5 },
  { label: 'GMT (UTC+0)', offset: 0 },
  { label: 'CET (UTC+1)', offset: 1 },
  { label: 'JST (UTC+9)', offset: 9 },
  { label: 'AEST (UTC+10)', offset: 10 }
];

export default function JetLagPlanner() {
  const [departure, setDeparture] = useState(TIMEZONES[1].offset);
  const [arrival, setArrival] = useState(TIMEZONES[3].offset);
  const [tripDate, setTripDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split('T')[0];
  });
  const [plan, setPlan] = useState(null);

  const generatePlan = () => {
    const offsetDiff = arrival - departure;
    if (offsetDiff === 0) {
      setPlan([]);
      return;
    }

    const direction = offsetDiff > 0 ? 'East' : 'West';
    const absDiff = Math.abs(offsetDiff);
    
    // We create a 3 day adjustment window.
    const scheduledDays = [];
    for (let day = 1; day <= Math.min(3, absDiff); day++) {
      let sleepTarget, lightExposure, melatoninMsg;
      if (direction === 'East') {
        // Phase Advance: bed earlier, morning light, evening melatonin
        sleepTarget = `Go to bed ${day} hour(s) earlier (e.g. 10PM -> 9PM)`;
        lightExposure = 'Seek bright light early morning. Avoid light late evening.';
        melatoninMsg = 'Consider 0.5-3mg Melatonin 2-3 hours before early bedtime.';
      } else {
        // Phase Delay: bed later, evening light, morning dark
        sleepTarget = `Go to bed ${day} hour(s) later (e.g. 10PM -> 11PM)`;
        lightExposure = 'Seek bright light in the evening. Avoid light in the early morning.';
        melatoninMsg = 'Optional: Melatonin in the morning to delay body clock (if waking too early).';
      }

      scheduledDays.push({
        day,
        sleepTarget,
        lightExposure,
        melatoninMsg
      });
    }

    setPlan({ direction, absDiff, scheduledDays });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-[hsl(var(--card))] border p-6 rounded-2xl shadow-sm space-y-5">
        <h2 className="font-bold flex items-center gap-2">
          <Plane className="w-5 h-5 text-sky-500" />
          Flight Details
        </h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1"><PlaneTakeoff className="w-3 h-3"/> Departure TZ</label>
            <select 
              value={departure} 
              onChange={e => setDeparture(Number(e.target.value))}
              className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-sky-500 outline-none"
            >
              {TIMEZONES.map(tz => <option key={tz.label} value={tz.offset}>{tz.label}</option>)}
            </select>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1"><PlaneLanding className="w-3 h-3"/> Arrival TZ</label>
            <select 
              value={arrival} 
              onChange={e => setArrival(Number(e.target.value))}
              className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-sky-500 outline-none"
            >
              {TIMEZONES.map(tz => <option key={tz.label} value={tz.offset}>{tz.label}</option>)}
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1"><Calendar className="w-3 h-3"/> Trip Start Date</label>
          <input 
            type="date"
            value={tripDate}
            onChange={e => setTripDate(e.target.value)}
            className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-sky-500 outline-none"
          />
        </div>

        <button 
          onClick={generatePlan}
          className="w-full py-3 bg-sky-500 hover:bg-sky-600 outline-none transition-colors rounded-xl text-white font-bold flex items-center justify-center gap-2 shadow-md"
        >
          Generate Recovery Plan
        </button>
      </div>

      {plan && (
        <div className="space-y-4">
          <div className="bg-[hsl(var(--card))] border-2 border-sky-500/30 bg-sky-500/5 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-sky-500 mb-1">Direction</p>
              <h2 className="text-3xl font-bold flex items-center gap-2">
                Traveling {plan.direction}
              </h2>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{plan.absDiff}h</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Time Difference</p>
            </div>
          </div>

          <div className="bg-[hsl(var(--card))] border p-5 rounded-2xl space-y-4">
            <h3 className="font-semibold pb-2 border-b border-[hsl(var(--border))]">Daily Adjustment Strategy</h3>
            
            <div className="space-y-6">
              {plan.scheduledDays.map(day => (
                <div key={day.day} className="relative pl-4 space-y-2 border-l-2 border-sky-500/30">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full border-2 border-[hsl(var(--card))] bg-sky-500" />
                  <h4 className="font-bold text-sky-500 tracking-tight text-sm uppercase">Pre-Trip Day {day.day}</h4>
                  
                  <div className="grid grid-cols-1 gap-2 mt-2">
                    <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                      <BedDouble className="w-4 h-4 mt-0.5 text-indigo-400 shrink-0" />
                      <p className="text-sm">{day.sleepTarget}</p>
                    </div>
                    <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                      <Sun className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
                      <p className="text-sm">{day.lightExposure}</p>
                    </div>
                    <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                      <Coffee className="w-4 h-4 mt-0.5 text-amber-600 shrink-0" />
                      <p className="text-sm">{day.melatoninMsg}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {plan && plan.scheduledDays.length === 0 && (
         <div className="p-6 border rounded-2xl text-center bg-[hsl(var(--muted))]">
            <p className="font-semibold">No significant timezone difference.</p>
            <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1">You won't experience jet lag!</p>
         </div>
      )}
    </div>
  );
}
