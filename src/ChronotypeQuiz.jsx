import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Mail, Share2, Copy, Check, Star } from 'lucide-react';

const QUESTIONS = [
  { q: 'What time do you naturally wake up without an alarm?', opts: [
    { text: 'Before 6 AM', s: { lion: 3, bear: 1 } },
    { text: '6-7 AM', s: { lion: 2, bear: 2 } },
    { text: '7-9 AM', s: { bear: 3, dolphin: 1 } },
    { text: 'After 9 AM', s: { wolf: 3 } },
  ]},
  { q: 'How easy is it for you to wake up in the morning?', opts: [
    { text: 'Very easy - I jump out of bed', s: { lion: 3 } },
    { text: 'Fairly easy with an alarm', s: { bear: 2, lion: 1 } },
    { text: 'Difficult - I hit snooze often', s: { wolf: 3 } },
    { text: 'Unpredictable - some days easy, some days hard', s: { dolphin: 3 } },
  ]},
  { q: 'When do you feel most alert and focused?', opts: [
    { text: 'Early morning (6-10 AM)', s: { lion: 3 } },
    { text: 'Late morning to early afternoon', s: { bear: 3 } },
    { text: 'Late afternoon to evening', s: { wolf: 3 } },
    { text: 'It varies day to day', s: { dolphin: 3 } },
  ]},
  { q: 'If you had no obligations, what time would you go to sleep?', opts: [
    { text: 'Before 10 PM', s: { lion: 3 } },
    { text: '10 PM - midnight', s: { bear: 3 } },
    { text: 'After midnight', s: { wolf: 3 } },
    { text: 'I struggle to fall asleep at any set time', s: { dolphin: 3 } },
  ]},
  { q: 'How would you describe your appetite in the morning?', opts: [
    { text: 'Very hungry - I eat a big breakfast', s: { lion: 3 } },
    { text: 'Moderately hungry', s: { bear: 2, lion: 1 } },
    { text: 'Not hungry until late morning', s: { wolf: 3 } },
    { text: 'Inconsistent - sometimes hungry, sometimes not', s: { dolphin: 2, wolf: 1 } },
  ]},
  { q: 'How would you describe your sleep quality?', opts: [
    { text: 'I sleep deeply and rarely wake up', s: { lion: 2, bear: 2 } },
    { text: 'Generally good with occasional disturbances', s: { bear: 3 } },
    { text: 'I fall asleep late but sleep soundly', s: { wolf: 3 } },
    { text: 'Light sleeper - I wake up frequently', s: { dolphin: 3 } },
  ]},
  { q: 'When do you prefer to exercise?', opts: [
    { text: 'Early morning', s: { lion: 3 } },
    { text: 'Midday or lunch break', s: { bear: 3 } },
    { text: 'Late afternoon or evening', s: { wolf: 3 } },
    { text: 'Whenever I can - no strong preference', s: { dolphin: 2, bear: 1 } },
  ]},
  { q: 'How do you feel about deadlines?', opts: [
    { text: 'I tackle them early and finish ahead of time', s: { lion: 3 } },
    { text: 'I plan steadily and finish on time', s: { bear: 3 } },
    { text: 'I do my best work at the last minute', s: { wolf: 3 } },
    { text: 'I overthink them and stress throughout', s: { dolphin: 3 } },
  ]},
  { q: 'What is your energy like in the afternoon (2-4 PM)?', opts: [
    { text: 'It dips - I am winding down', s: { lion: 2, dolphin: 1 } },
    { text: 'Slight dip but manageable', s: { bear: 3 } },
    { text: 'I am just hitting my stride', s: { wolf: 3 } },
    { text: 'Unpredictable - sometimes crash, sometimes fine', s: { dolphin: 3 } },
  ]},
  { q: 'How social do you feel in the evening?', opts: [
    { text: 'Not very - I prefer quiet evenings at home', s: { lion: 3 } },
    { text: 'Moderately social', s: { bear: 3 } },
    { text: 'Very social - evenings are my prime time', s: { wolf: 3 } },
    { text: 'It depends on my mood and energy', s: { dolphin: 3 } },
  ]},
  { q: 'If you nap, when does it usually happen?', opts: [
    { text: 'I rarely nap', s: { lion: 3 } },
    { text: 'Early-to-mid afternoon', s: { bear: 3 } },
    { text: 'Late afternoon', s: { wolf: 2, bear: 1 } },
    { text: 'Whenever I can - I am often tired', s: { dolphin: 3 } },
  ]},
  { q: 'How would you describe your personality?', opts: [
    { text: 'Driven, ambitious, and disciplined', s: { lion: 3 } },
    { text: 'Friendly, steady, and team-oriented', s: { bear: 3 } },
    { text: 'Creative, impulsive, and spontaneous', s: { wolf: 3 } },
    { text: 'Cautious, analytical, and detail-oriented', s: { dolphin: 3 } },
  ]},
  { q: 'How quickly do you fall asleep?', opts: [
    { text: 'Very quickly - within minutes', s: { lion: 2, bear: 2 } },
    { text: 'Within 15-20 minutes', s: { bear: 3 } },
    { text: 'It takes a while - my mind is still active', s: { wolf: 2, dolphin: 1 } },
    { text: 'Highly variable - sometimes hours', s: { dolphin: 3 } },
  ]},
  { q: 'What kind of work environment do you prefer?', opts: [
    { text: 'Structured with clear goals early in the day', s: { lion: 3 } },
    { text: 'Collaborative with a standard 9-5 rhythm', s: { bear: 3 } },
    { text: 'Flexible with room for late-night bursts', s: { wolf: 3 } },
    { text: 'Quiet and focused with minimal interruptions', s: { dolphin: 3 } },
  ]},
  { q: 'After a poor night of sleep, how do you feel?', opts: [
    { text: 'I push through - discipline keeps me going', s: { lion: 3 } },
    { text: 'I am sluggish but functional', s: { bear: 3 } },
    { text: 'I compensate by sleeping in or napping', s: { wolf: 3 } },
    { text: 'I feel terrible - it ruins my whole day', s: { dolphin: 3 } },
  ]},
];

const PROFILES = {
  lion: {
    name: 'Lion', emoji: '\u{1F981}',
    color: 'amber',
    tagline: 'The Early Achiever',
    description: 'You are a driven morning person who thrives on structure and discipline. Your natural energy peaks early, making mornings your power zone.',
    sleepWindow: '10:00 PM - 6:00 AM',
    peakFocus: '8:00 AM - 12:00 PM',
    meals: { breakfast: '6:30 AM', lunch: '12:00 PM', dinner: '6:30 PM' },
    tips: ['Tackle your hardest task before 10 AM', 'Avoid caffeine after 12 PM', 'Wind down by 9 PM with a book or meditation'],
  },
  bear: {
    name: 'Bear', emoji: '\u{1F43B}',
    color: 'emerald',
    tagline: 'The Steady Performer',
    description: 'You follow the solar cycle naturally. Your energy is stable and predictable, making you adaptable and great in team environments.',
    sleepWindow: '11:00 PM - 7:00 AM',
    peakFocus: '10:00 AM - 2:00 PM',
    meals: { breakfast: '7:30 AM', lunch: '12:30 PM', dinner: '7:00 PM' },
    tips: ['Use your mid-morning peak for creative work', 'Take a 20-min walk after lunch to beat the dip', 'Keep a consistent bedtime routine'],
  },
  wolf: {
    name: 'Wolf', emoji: '\u{1F43A}',
    color: 'violet',
    tagline: 'The Night Creator',
    description: 'You come alive when the rest of the world slows down. Your creativity and energy surge in the evening, making you a natural night owl.',
    sleepWindow: '12:00 AM - 8:00 AM',
    peakFocus: '5:00 PM - 9:00 PM',
    meals: { breakfast: '9:00 AM', lunch: '1:30 PM', dinner: '8:00 PM' },
    tips: ['Protect your evening creative sessions', 'Get sunlight within 30 min of waking to anchor your clock', 'Avoid screens 1 hour before sleep'],
  },
  dolphin: {
    name: 'Dolphin', emoji: '\u{1F42C}',
    color: 'sky',
    tagline: 'The Light Sleeper',
    description: 'You have a sensitive nervous system and irregular sleep patterns. Your intelligence and attention to detail are your superpowers.',
    sleepWindow: '11:30 PM - 6:30 AM',
    peakFocus: '3:00 PM - 9:00 PM',
    meals: { breakfast: '7:30 AM', lunch: '12:00 PM', dinner: '7:30 PM' },
    tips: ['Try yoga or meditation before bed', 'Break big tasks into smaller chunks to reduce overwhelm', 'Limit caffeine to one cup before 10 AM'],
  },
};

const COLOR_MAP = {
  amber:   { bg: 'bg-amber-500',   bg10: 'bg-amber-500/10',   border: 'border-amber-500/30',   text: 'text-amber-500'   },
  emerald: { bg: 'bg-emerald-500', bg10: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-500' },
  violet:  { bg: 'bg-violet-500',  bg10: 'bg-violet-500/10',  border: 'border-violet-500/30',  text: 'text-violet-500'  },
  sky:     { bg: 'bg-sky-500',     bg10: 'bg-sky-500/10',     border: 'border-sky-500/30',     text: 'text-sky-500'     },
};

export default function ChronotypeQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState('');
  const [shareFeedback, setShareFeedback] = useState(null);

  const handleAnswer = (qIdx, optIdx) => {
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
    setTimeout(() => {
      if (qIdx < QUESTIONS.length - 1) setStep(qIdx + 1);
      else setStep(QUESTIONS.length);
    }, 300);
  };

  const getResult = () => {
    const scores = { lion: 0, bear: 0, wolf: 0, dolphin: 0 };
    Object.entries(answers).forEach(([qIdx, optIdx]) => {
      const s = QUESTIONS[Number(qIdx)].opts[optIdx].s;
      Object.entries(s).forEach(([type, val]) => { scores[type] += val; });
    });
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    return { type: winner, scores };
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) setStep(QUESTIONS.length + 1);
  };

  const buildShareText = () => {
    const r = getResult();
    const p = PROFILES[r.type];
    return `My chronotype is ${p.emoji} ${p.name} — ${p.tagline}. Sleep: ${p.sleepWindow} | Focus: ${p.peakFocus} | Meal timing: breakfast ${p.meals.breakfast}, lunch ${p.meals.lunch}, dinner ${p.meals.dinner}.`;
  };

  const handleShareResult = async () => {
    const text = buildShareText();
    const title = 'My Chronotype Result';
    const url = typeof window !== 'undefined' ? window.location.href : undefined;

    try {
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        await navigator.share({ title, text, url });
        setShareFeedback('shared');
      } else {
        await navigator.clipboard.writeText(text);
        setShareFeedback('copied');
      }
    } catch {
      // User cancelled share, clipboard unavailable, etc.
      setShareFeedback(null);
      return;
    }

    setTimeout(() => setShareFeedback(null), 2000);
  };

  const progress = Math.min(step, QUESTIONS.length) / QUESTIONS.length * 100;

  /* Email Gate */
  if (step === QUESTIONS.length) {
    return (
      <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-[hsl(var(--card))] border p-8 rounded-2xl shadow-sm text-center space-y-5">
          <div className="inline-flex p-3 rounded-full bg-indigo-500/10 mb-2">
            <Mail className="w-8 h-8 text-indigo-500" />
          </div>
          <h2 className="text-2xl font-bold">Your results are ready!</h2>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">Enter your email to unlock your personalized chronotype profile, including optimal sleep windows, peak focus hours, and meal timing.</p>
          <form onSubmit={handleEmailSubmit} className="space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[hsl(var(--muted))] rounded-xl p-3 text-sm outline-none focus:ring-2 ring-indigo-500 transition-all"
            />
            <button type="submit" className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 rounded-xl text-white font-bold transition-colors shadow-md">
              Show My Results
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* Result Card */
  if (step === QUESTIONS.length + 1) {
    const r = getResult();
    const p = PROFILES[r.type];
    const c = COLOR_MAP[p.color];

    return (
      <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className={`border-2 ${c.border} ${c.bg10} p-6 rounded-2xl text-center space-y-3`}>
          <span className="text-5xl">{p.emoji}</span>
          <h2 className="text-3xl font-extrabold">{p.name}</h2>
          <p className={`text-sm font-semibold ${c.text}`}>{p.tagline}</p>
          <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">{p.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[hsl(var(--card))] border p-4 rounded-2xl space-y-1">
            <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Sleep Window</p>
            <p className="text-lg font-bold">{p.sleepWindow}</p>
          </div>
          <div className="bg-[hsl(var(--card))] border p-4 rounded-2xl space-y-1">
            <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Peak Focus</p>
            <p className="text-lg font-bold">{p.peakFocus}</p>
          </div>
        </div>

        <div className="bg-[hsl(var(--card))] border p-4 rounded-2xl">
          <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] mb-3">Optimal Meal Timing</p>
          <div className="flex justify-between text-center">
            {Object.entries(p.meals).map(([meal, time]) => (
              <div key={meal}>
                <p className="text-lg font-bold">{time}</p>
                <p className="text-xs capitalize text-[hsl(var(--muted-foreground))]">{meal}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[hsl(var(--card))] border p-4 rounded-2xl space-y-3">
          <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))]">Pro Tips</p>
          {p.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-2">
              <Star className={`w-4 h-4 mt-0.5 shrink-0 ${c.text}`} />
              <p className="text-sm">{tip}</p>
            </div>
          ))}
        </div>

        <button
          onClick={handleShareResult}
          className={`w-full py-3 ${c.bg} hover:opacity-90 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all shadow-md`}
        >
          {shareFeedback === 'shared' ? (
            <>
              <Check className="w-5 h-5" /> Shared!
            </>
          ) : shareFeedback === 'copied' ? (
            <>
              <Check className="w-5 h-5" /> Copied!
            </>
          ) : (
            <>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' ? (
                <Share2 className="w-5 h-5" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
              Share My Result
            </>
          )}
        </button>

        <button
          onClick={() => { setStep(0); setAnswers({}); setEmail(''); }}
          className="w-full py-2 text-sm font-medium text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
        >
          Retake Quiz
        </button>
      </div>
    );
  }

  /* Question View */
  const currentQ = QUESTIONS[step];
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium text-[hsl(var(--muted-foreground))]">
          <span>Question {step + 1} of {QUESTIONS.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-[hsl(var(--muted))] overflow-hidden">
          <div className="h-full bg-indigo-500 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="bg-[hsl(var(--card))] border p-6 rounded-2xl shadow-sm space-y-5">
        <h3 className="text-lg font-bold leading-tight">{currentQ.q}</h3>
        <div className="space-y-2">
          {currentQ.opts.map((opt, oi) => {
            const selected = answers[step] === oi;
            return (
              <button
                key={oi}
                onClick={() => handleAnswer(step, oi)}
                className={`w-full text-left p-4 rounded-xl border transition-all text-sm ${
                  selected
                    ? 'bg-indigo-500/10 border-indigo-500/40 font-semibold'
                    : 'bg-[hsl(var(--muted))] border-transparent hover:bg-indigo-500/5'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="flex-1 py-3 rounded-xl border font-semibold text-sm flex items-center justify-center gap-1 hover:bg-[hsl(var(--muted))] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
        )}
        {answers[step] !== undefined && step < QUESTIONS.length - 1 && (
          <button
            onClick={() => setStep(step + 1)}
            className="flex-1 py-3 rounded-xl bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-1 hover:bg-indigo-600 transition-colors shadow-md"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        )}
        {answers[step] !== undefined && step === QUESTIONS.length - 1 && (
          <button
            onClick={() => setStep(QUESTIONS.length)}
            className="flex-1 py-3 rounded-xl bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-1 hover:bg-indigo-600 transition-colors shadow-md"
          >
            See Results <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
