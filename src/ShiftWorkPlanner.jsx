import React, { useMemo, useState } from 'react';
import { CalendarDays, Clock, BedDouble, EyeOff, Coffee } from 'lucide-react';

const PATTERNS = [
  {
    id: 'nights',
    label: 'Nights',
    cycleDays: 7,
    dayTypes: ['work', 'work', 'work', 'work', 'work', 'work', 'work'],
    helper: 'Permanent night shifts (same hours each work day).',
  },
  {
    id: '4on4off',
    label: '4-on-4-off',
    cycleDays: 8,
    dayTypes: ['work', 'work', 'work', 'work', 'off', 'off', 'off', 'off'],
    helper: 'Four work days followed by four off days.',
  },
  {
    id: 'panama',
    label: 'Panama',
    cycleDays: 14,
    // Week A: WWOOWWW, Week B: OOWWOOO
    dayTypes: ['work', 'work', 'off', 'off', 'work', 'work', 'work', 'off', 'off', 'work', 'work', 'off', 'off', 'off'],
    helper: '2-2-3 pattern across a 14-day cycle (7 work days).',
  },
  {
    id: 'rotating',
    label: 'Rotating',
    cycleDays: 7,
    dayTypes: ['work', 'work', 'work', 'work', 'work', 'off', 'off'],
    helper: 'Work days start 2 hours later each day (uses your entered start/end as Day 1).',
    rotationStepMinutes: 120,
  },
];

const DEFAULT_START = '19:00';
const DEFAULT_END = '07:00';

const clampMod = (n, mod) => ((n % mod) + mod) % mod;

const parseTimeToMinutes = (hhmm) => {
  if (!hhmm || typeof hhmm !== 'string') return null;
  const [hh, mm] = hhmm.split(':').map(Number);
  if (!Number.isFinite(hh) || !Number.isFinite(mm)) return null;
  return hh * 60 + mm;
};

const formatMinutesTo12h = (minutes) => {
  const m = clampMod(minutes, 1440);
  let hh = Math.floor(m / 60);
  const mm = m % 60;
  const ampm = hh >= 12 ? 'PM' : 'AM';
  hh = hh % 12;
  if (hh === 0) hh = 12;
  return `${hh}:${String(mm).padStart(2, '0')} ${ampm}`;
};

const diffMinutes = (startMin, endMin) => {
  // Duration from start -> end, allowing overnight.
  const raw = endMin - startMin;
  return raw > 0 ? raw : raw + 1440;
};

const isOvernightShift = (startMin, endMin) => endMin <= startMin;

function buildDayShiftTimes({ pattern, dayIndex, baseStartMin, baseEndMin }) {
  const duration = diffMinutes(baseStartMin, baseEndMin);

  if (pattern.id === 'rotating') {
    const step = pattern.rotationStepMinutes ?? 0;
    const start = clampMod(baseStartMin + dayIndex * step, 1440);
    const end = clampMod(start + duration, 1440);
    return { start, end, duration };
  }

  return { start: baseStartMin, end: baseEndMin, duration };
}

function recommendForWorkDay({ shiftStart, shiftEnd }) {
  const overnight = isOvernightShift(shiftStart, shiftEnd);

  if (overnight) {
    const mainSleepStart = shiftEnd + 60;
    const mainSleepEnd = mainSleepStart + 450;
    const blackoutStart = mainSleepStart - 15;
    const blackoutEnd = mainSleepEnd + 15;

    return {
      sleepWindow: `${formatMinutesTo12h(mainSleepStart)} – ${formatMinutesTo12h(mainSleepEnd)} (after shift)`,
      blackout: `${formatMinutesTo12h(blackoutStart)} – ${formatMinutesTo12h(blackoutEnd)}`,
      nap: '90 min nap 6–8 hours before shift; optional 20 min top-up 1–2 hours before start.',
    };
  }

  // Day/evening shift: anchor wake time before shift.
  const sleepEnd = shiftStart - 90;
  const sleepStart = sleepEnd - 450;
  const blackoutStart = sleepStart - 15;
  const blackoutEnd = sleepEnd + 15;

  return {
    sleepWindow: `${formatMinutesTo12h(sleepStart)} – ${formatMinutesTo12h(sleepEnd)} (before shift)`,
    blackout: `${formatMinutesTo12h(blackoutStart)} – ${formatMinutesTo12h(blackoutEnd)}`,
    nap: 'Optional 10–20 min power nap around 1–3 PM; avoid naps after 4 PM.',
  };
}

function recommendForOffDay({ previousWasOvernight }) {
  const sleepStart = parseTimeToMinutes('23:00');
  const sleepEnd = parseTimeToMinutes('07:00');
  const blackoutStart = sleepStart - 15;
  const blackoutEnd = sleepEnd + 15;

  return {
    sleepWindow: `${formatMinutesTo12h(sleepStart)} – ${formatMinutesTo12h(sleepEnd)}`,
    blackout: `${formatMinutesTo12h(blackoutStart)} – ${formatMinutesTo12h(blackoutEnd)} (optional if room is already dark)`,
    nap: previousWasOvernight
      ? 'Transition day: take a 90 min recovery nap early afternoon; keep bedtime around 10:30–11:30 PM.'
      : 'If needed, take a 20–30 min nap early afternoon; avoid long late naps.',
  };
}

export default function ShiftWorkPlanner() {
  const [patternId, setPatternId] = useState('nights');
  const [shiftStart, setShiftStart] = useState(DEFAULT_START);
  const [shiftEnd, setShiftEnd] = useState(DEFAULT_END);
  const [plan, setPlan] = useState(null);

  const pattern = useMemo(() => PATTERNS.find(p => p.id === patternId) ?? PATTERNS[0], [patternId]);

  const generate = () => {
    const startMin = parseTimeToMinutes(shiftStart);
    const endMin = parseTimeToMinutes(shiftEnd);
    if (startMin === null || endMin === null) return;

    const days = pattern.dayTypes.map((dayType, idx) => {
      if (dayType === 'off') {
        const prevType = pattern.dayTypes[clampMod(idx - 1, pattern.dayTypes.length)];
        let prevOvernight = false;
        if (prevType === 'work') {
          const prevShift = buildDayShiftTimes({ pattern, dayIndex: idx - 1, baseStartMin: startMin, baseEndMin: endMin });
          prevOvernight = isOvernightShift(prevShift.start, prevShift.end);
        }

        return {
          dayNumber: idx + 1,
          kind: 'Off',
          shiftLabel: '—',
          ...recommendForOffDay({ previousWasOvernight: prevOvernight }),
        };
      }

      const shift = buildDayShiftTimes({ pattern, dayIndex: idx, baseStartMin: startMin, baseEndMin: endMin });
      const overnight = isOvernightShift(shift.start, shift.end);
      const kind = overnight ? 'Work (Night)' : 'Work';
      const shiftLabel = `${formatMinutesTo12h(shift.start)} – ${formatMinutesTo12h(shift.end)}`;

      return {
        dayNumber: idx + 1,
        kind,
        shiftLabel,
        ...recommendForWorkDay({ shiftStart: shift.start, shiftEnd: shift.end }),
      };
    });

    setPlan({ pattern, shiftStart, shiftEnd, days });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-[hsl(var(--card))] border p-6 rounded-2xl shadow-sm space-y-5">
        <h2 className="font-bold flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-indigo-500" />
          Shift Worker Sleep Planner
        </h2>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Shift pattern</label>
          <select
            value={patternId}
            onChange={(e) => setPatternId(e.target.value)}
            className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-indigo-500 outline-none"
          >
            {PATTERNS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">{pattern.helper}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1">
              <Clock className="w-3 h-3" /> Shift start
            </label>
            <input
              type="time"
              value={shiftStart}
              onChange={(e) => setShiftStart(e.target.value)}
              className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-indigo-500 outline-none"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] flex items-center gap-1">
              <Clock className="w-3 h-3" /> Shift end
            </label>
            <input
              type="time"
              value={shiftEnd}
              onChange={(e) => setShiftEnd(e.target.value)}
              className="w-full bg-[hsl(var(--muted))] border-none rounded-xl p-3 text-sm focus:ring-2 ring-indigo-500 outline-none"
            />
          </div>
        </div>

        <button
          onClick={generate}
          className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 outline-none transition-colors rounded-xl text-white font-bold shadow-md"
        >
          Generate {pattern.cycleDays}-Day Plan
        </button>
      </div>

      {plan && (
        <div className="space-y-4">
          {plan.days.map((d) => (
            <div key={d.dayNumber} className="bg-[hsl(var(--card))] border p-5 rounded-2xl space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Day {d.dayNumber}</p>
                  <h3 className="text-lg font-bold tracking-tight">{d.kind}</h3>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Shift</p>
                  <p className="text-sm font-bold">{d.shiftLabel}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                  <BedDouble className="w-4 h-4 mt-0.5 text-indigo-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Recommended sleep window</p>
                    <p className="text-sm font-medium">{d.sleepWindow}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                  <EyeOff className="w-4 h-4 mt-0.5 text-indigo-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Blackout curtain times</p>
                    <p className="text-sm font-medium">{d.blackout}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-[hsl(var(--muted))] p-3 rounded-xl">
                  <Coffee className="w-4 h-4 mt-0.5 text-indigo-500 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Nap strategy</p>
                    <p className="text-sm font-medium">{d.nap}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
