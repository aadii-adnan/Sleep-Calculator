import React, { useState, useEffect } from 'react';
import { Clock, BedDouble } from 'lucide-react';

export default function SleepCalculator() {
  const [wakeTime, setWakeTime] = useState('07:00');
  const [desiredCycles, setDesiredCycles] = useState(5);
  const [schedule, setSchedule] = useState(null);

  useEffect(() => {
    calculateSchedule(wakeTime, desiredCycles);
  }, [wakeTime, desiredCycles]);

  const calculateSchedule = (timeStr, cycles) => {
    if (!timeStr) return;
    const [hours, minutes] = timeStr.split(':').map(Number);
    const wakeDate = new Date();
    wakeDate.setHours(hours, minutes, 0, 0);

    const sleepLatency = 14;
    const cycleMinutes = 90;
    const totalSleepMinutes = cycleMinutes * cycles;
    const totalMinutesToSubtract = sleepLatency + totalSleepMinutes;

    const bedDate = new Date(wakeDate.getTime() - totalMinutesToSubtract * 60000);
    const asleepDate = new Date(bedDate.getTime() + sleepLatency * 60000);

    const timeline = [];
    timeline.push({ label: 'Get in bed', time: bedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), kind: 'start' });
    timeline.push({ label: 'Fall asleep (14 min buffer)', time: asleepDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), kind: 'asleep' });
    
    let currentPhase = new Date(asleepDate.getTime());
    for (let c = 1; c <= cycles; c++) {
      currentPhase = new Date(currentPhase.getTime() + cycleMinutes * 60000);
      timeline.push({
        label: `Cycle ${c} complete`,
        time: currentPhase.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        kind: 'cycle'
      });
    }

    setSchedule({
      bedtime: bedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      totalSleepHours: totalSleepMinutes / 60,
      timeline,
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[hsl(var(--card))] border p-6 rounded-2xl shadow-sm space-y-6">
        <div className="space-y-2">
          <label htmlFor="wakeTime" className="block text-sm font-medium text-[hsl(var(--muted-foreground))]">
            When do you want to wake up?
          </label>
          <div className="relative">
            <input
              id="wakeTime"
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full text-3xl font-semibold bg-transparent border-b-2 border-indigo-500/30 focus:border-indigo-500 outline-none pb-2 transition-colors cursor-pointer"
            />
            <Clock className="absolute right-2 top-2 w-6 h-6 text-[hsl(var(--muted-foreground))]" />
          </div>
        </div>
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-[hsl(var(--muted-foreground))]">
            Desired Sleep Cycles
          </label>
          <div className="flex gap-3">
            {[5, 6, 7].map(c => (
              <button
                key={c}
                onClick={() => setDesiredCycles(c)}
                className={`flex-1 py-3 rounded-xl border text-center transition-all ${
                  desiredCycles === c 
                    ? 'bg-indigo-500 border-indigo-500 text-white font-semibold shadow-md'
                    : 'bg-[hsl(var(--muted))] border-transparent hover:bg-indigo-500/10'
                }`}
              >
                <span className="block text-lg">{c}</span>
                <span className="text-xs opacity-80">{c * 1.5} hrs</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {schedule && (
        <div className="space-y-4">
          <div className="bg-[hsl(var(--card))] border-2 border-indigo-500/30 bg-indigo-500/5 p-6 rounded-2xl flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-indigo-500 mb-1">Exact Target Bedtime</p>
              <div className="flex items-center gap-3">
                 <BedDouble className="w-6 h-6 text-[hsl(var(--foreground))]" />
                 <h2 className="text-3xl font-bold">{schedule.bedtime}</h2>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">{schedule.totalSleepHours}h</p>
              <p className="text-xs text-[hsl(var(--muted-foreground))]">Sleep Time</p>
            </div>
          </div>

          <div className="bg-[hsl(var(--card))] border p-5 rounded-2xl space-y-4">
            <h3 className="font-semibold text-[hsl(var(--foreground))]">Night Timeline</h3>
            <div className="relative border-l-2 border-[hsl(var(--border))] ml-3 space-y-6 py-2">
              {schedule.timeline.map((step, idx) => {
                const isEnd = idx === schedule.timeline.length - 1;
                return (
                  <div key={idx} className="relative pl-6">
                    <div className={`absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-[hsl(var(--card))] ${
                      step.kind === 'start' ? 'bg-indigo-400' :
                      step.kind === 'asleep' ? 'bg-indigo-500' :
                      isEnd ? 'bg-green-500 w-4 h-4 -left-2 top-1' :
                      'bg-indigo-500/40'
                    }`} />
                    
                    <div className="flex justify-between items-start">
                      <div>
                         <p className={`text-sm ${
                           isEnd ? 'font-bold text-green-500' : 
                           step.kind === 'start' ? 'font-semibold text-indigo-400' :
                           'font-medium'
                         }`}>
                           {isEnd ? 'Wake up!' : step.label}
                         </p>
                         {step.kind === 'cycle' && !isEnd && (
                           <p className="text-xs text-[hsl(var(--muted-foreground))]">90 min passed</p>
                         )}
                      </div>
                      <span className="text-sm font-semibold text-[hsl(var(--muted-foreground))]">
                        {step.time}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
