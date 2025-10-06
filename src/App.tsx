import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import TalkySortWorld from './App.tsx';

/*
  Talky Sort World — Single-file React component (fully self-contained)
  ------------------------------------------------------------------
  Features:
  - Drag & drop sorting into labeled zones.
  - Accessible fallback: tap/click an item then tap/click a zone to 'drop' (works on mobile).
  - Preloads animal sounds and plays them on correct placement.
  - Talky gives gentle text-to-speech feedback (soft voice selection when available).
  - Stars persisted to localStorage.

  Developer notes:
  - Please add the sound files referenced under `public/sounds/` (the app will silently ignore missing files).
  - If you want custom styling, replace inline style objects below with CSS or Tailwind classes.
*/

interface Zone {
  id: string;
  label: string;
}

interface Item {
  id: string;
  name: string;
  emoji: string;
  target: string;
  sound?: string;
  soundText?: string;
}

interface CategoryConfig {
  title: string;
  zones: Zone[];
  items: Item[];
}

interface CategoryConfigs {
  [key: string]: CategoryConfig;
}

const CATEGORY_CONFIGS: CategoryConfigs = {
  Animals: {
    title: 'Animals',
    zones: [
      { id: 'pet', label: 'Pet' },
      { id: 'farm', label: 'Farm' },
      { id: 'wild', label: 'Wild' },
    ],
    items: [
      { id: 'dog', name: 'Dog', emoji: '🐶', target: 'pet', sound: '/sounds/dog.mp3', soundText: 'woof woof' },
      { id: 'cat', name: 'Cat', emoji: '🐱', target: 'pet', sound: '/sounds/cat.mp3', soundText: 'meow' },
      { id: 'parrot', name: 'Parrot', emoji: '🦜', target: 'pet', sound: '/sounds/parrot.mp3', soundText: 'squawk' },
      { id: 'cow', name: 'Cow', emoji: '🐮', target: 'farm', sound: '/sounds/cow.mp3', soundText: 'maa maa' },
      { id: 'sheep', name: 'Sheep', emoji: '🐑', target: 'farm', sound: '/sounds/sheep.mp3', soundText: 'baa baa' },
      { id: 'pig', name: 'Pig', emoji: '🐷', target: 'farm', sound: '/sounds/pig.mp3', soundText: 'oink oink' },
      { id: 'horse', name: 'Horse', emoji: '🐴', target: 'farm', sound: '/sounds/horse.mp3', soundText: 'neigh' },
      { id: 'duck', name: 'Duck', emoji: '🦆', target: 'farm', sound: '/sounds/duck.mp3', soundText: 'quack quack' },
      { id: 'goat', name: 'Goat', emoji: '🐐', target: 'farm', sound: '/sounds/goat.mp3', soundText: 'maa' },
      { id: 'lion', name: 'Lion', emoji: '🦁', target: 'wild', sound: '/sounds/lion.mp3', soundText: 'roar' },
      { id: 'tiger', name: 'Tiger', emoji: '🐯', target: 'wild', sound: '/sounds/tiger.mp3', soundText: 'growl' },
      { id: 'elephant', name: 'Elephant', emoji: '🐘', target: 'wild', sound: '/sounds/elephant.mp3', soundText: 'trumpet' },
      { id: 'monkey', name: 'Monkey', emoji: '🐵', target: 'wild', sound: '/sounds/monkey.mp3', soundText: 'chatter' },
      { id: 'bear', name: 'Bear', emoji: '🧸', target: 'wild', sound: '/sounds/bear.mp3', soundText: 'growl' },
    ],
  },

  Food: {
    title: 'Food',
    zones: [
      { id: 'fruits', label: 'Fruits' },
      { id: 'veggies', label: 'Veggies' },
      { id: 'sweets', label: 'Sweets' },
    ],
    items: [
      { id: 'apple', name: 'Apple', emoji: '🍎', target: 'fruits', sound: '/sounds/apple.mp3', soundText: 'apple' },
      { id: 'banana', name: 'Banana', emoji: '🍌', target: 'fruits', sound: '/sounds/banana.mp3', soundText: 'banana' },
      { id: 'grapes', name: 'Grapes', emoji: '🍇', target: 'fruits', sound: '/sounds/grapes.mp3', soundText: 'grapes' },
      { id: 'orange', name: 'Orange', emoji: '🍊', target: 'fruits', sound: '/sounds/orange.mp3', soundText: 'orange' },
      { id: 'mango', name: 'Mango', emoji: '🥭', target: 'fruits', sound: '/sounds/mango.mp3', soundText: 'mango' },
      { id: 'carrot', name: 'Carrot', emoji: '🥕', target: 'veggies', sound: '/sounds/carrot.mp3', soundText: 'carrot' },
      { id: 'broccoli', name: 'Broccoli', emoji: '🥦', target: 'veggies', sound: '/sounds/broccoli.mp3', soundText: 'broccoli' },
      { id: 'pepper', name: 'Pepper', emoji: '🫑', target: 'veggies', sound: '/sounds/pepper.mp3', soundText: 'pepper' },
      { id: 'spinach', name: 'Spinach', emoji: '🥬', target: 'veggies', sound: '/sounds/spinach.mp3', soundText: 'spinach' },
      { id: 'cake', name: 'Cake', emoji: '🍰', target: 'sweets', sound: '/sounds/cake.mp3', soundText: 'cake' },
      { id: 'cookie', name: 'Cookie', emoji: '🍪', target: 'sweets', sound: '/sounds/cookie.mp3', soundText: 'cookie' },
      { id: 'icecream', name: 'Ice cream', emoji: '🍨', target: 'sweets', sound: '/sounds/icecream.mp3', soundText: 'ice cream' },
      { id: 'chocolate', name: 'Chocolate', emoji: '🍫', target: 'sweets', sound: '/sounds/chocolate.mp3', soundText: 'chocolate' },
    ],
  },

  Emotions: {
    title: 'Emotions',
    zones: [
      { id: 'positive', label: 'Positive' },
      { id: 'neutral', label: 'Neutral' },
      { id: 'negative', label: 'Negative' },
    ],
    items: [
      { id: 'happy', name: 'Happy', emoji: '😊', target: 'positive', sound: '/sounds/happy.mp3', soundText: 'happy' },
      { id: 'excited', name: 'Excited', emoji: '🤩', target: 'positive', sound: '/sounds/excited.mp3', soundText: 'excited' },
      { id: 'calm', name: 'Calm', emoji: '😌', target: 'positive', sound: '/sounds/calm.mp3', soundText: 'calm' },
      { id: 'proud', name: 'Proud', emoji: '😇', target: 'positive', sound: '/sounds/proud.mp3', soundText: 'proud' },
      { id: 'surprised', name: 'Surprised', emoji: '😲', target: 'neutral', sound: '/sounds/surprised.mp3', soundText: 'surprised' },
      { id: 'ok', name: 'Okay', emoji: '🙂', target: 'neutral', sound: '/sounds/ok.mp3', soundText: 'okay' },
      { id: 'bored', name: 'Bored', emoji: '😐', target: 'neutral', sound: '/sounds/bored.mp3', soundText: 'bored' },
      { id: 'sad', name: 'Sad', emoji: '😢', target: 'negative', sound: '/sounds/sad.mp3', soundText: 'sad' },
      { id: 'angry', name: 'Angry', emoji: '😡', target: 'negative', sound: '/sounds/angry.mp3', soundText: 'angry' },
      { id: 'scared', name: 'Scared', emoji: '😨', target: 'negative', sound: '/sounds/scared.mp3', soundText: 'scared' },
      { id: 'tired', name: 'Tired', emoji: '😴', target: 'negative', sound: '/sounds/tired.mp3', soundText: 'tired' },
    ],
  },

  Toys: {
    title: 'Toys',
    zones: [
      { id: 'soft', label: 'Soft' },
      { id: 'hard', label: 'Hard' },
      { id: 'vehicles', label: 'Vehicles' },
    ],
    items: [
      { id: 'teddy', name: 'Teddy', emoji: '🧸', target: 'soft', sound: '/sounds/teddy.mp3', soundText: 'teddy bear' },
      { id: 'pillow', name: 'Pillow', emoji: '🛏️', target: 'soft', sound: '/sounds/pillow.mp3', soundText: 'pillow' },
      { id: 'blanket', name: 'Blanket', emoji: '🧶', target: 'soft', sound: '/sounds/blanket.mp3', soundText: 'blanket' },
      { id: 'doll', name: 'Doll', emoji: '🪆', target: 'soft', sound: '/sounds/doll.mp3', soundText: 'doll' },
      { id: 'ball', name: 'Ball', emoji: '⚽', target: 'hard', sound: '/sounds/ball.mp3', soundText: 'ball' },
      { id: 'blocks', name: 'Blocks', emoji: '🧩', target: 'hard', sound: '/sounds/blocks.mp3', soundText: 'blocks' },
      { id: 'puzzle', name: 'Puzzle', emoji: '🧠', target: 'hard', sound: '/sounds/puzzle.mp3', soundText: 'puzzle' },
      { id: 'car', name: 'Car', emoji: '🚗', target: 'vehicles', sound: '/sounds/car.mp3', soundText: 'car' },
      { id: 'train', name: 'Train', emoji: '🚂', target: 'vehicles', sound: '/sounds/train.mp3', soundText: 'train' },
      { id: 'plane', name: 'Plane', emoji: '✈️', target: 'vehicles', sound: '/sounds/plane.mp3', soundText: 'plane' },
      { id: 'truck', name: 'Truck', emoji: '🚚', target: 'vehicles', sound: '/sounds/truck.mp3', soundText: 'truck' },
    ],
  },
};

// Inline styles
const S = {
  container: { 
    minHeight: '100vh', 
    background: 'linear-gradient(180deg,#ebf8ff,#f3e8ff)', 
    color: '#111827', 
    padding: 20, 
    fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial' 
  },
  header: { 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingBottom: 12 
  },
  card: { 
    background: 'rgba(255,255,255,0.9)', 
    borderRadius: 12, 
    padding: 16, 
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)' 
  },
  bigButton: { 
    padding: 18, 
    borderRadius: 12, 
    background: '#eef2ff', 
    border: 'none', 
    cursor: 'pointer', 
    fontSize: 18 
  },
  item: { 
    width: 96, 
    height: 96, 
    display: 'flex', 
    flexDirection: 'column' as const, 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderRadius: 12, 
    background: 'white', 
    boxShadow: '0 6px 12px rgba(0,0,0,0.06)', 
    cursor: 'grab', 
    userSelect: 'none' as const 
  },
  zone: { 
    minHeight: 140, 
    padding: 12, 
    borderRadius: 12, 
    background: 'rgba(255,255,255,0.8)', 
    border: '2px dashed rgba(107,114,128,0.25)', 
    display: 'flex', 
    flexDirection: 'column' as const, 
    alignItems: 'center', 
    gap: 8 
  },
  footerTip: { 
    marginTop: 16, 
    color: '#6b7280', 
    fontSize: 13 
  },
  btnPrimary: { 
    background: '#7c3aed', 
    color: 'white', 
    padding: '10px 16px', 
    borderRadius: 10, 
    border: 'none', 
    cursor: 'pointer' 
  },
  btnSecondary: { 
    background: 'white', 
    color: '#111827', 
    padding: '10px 12px', 
    borderRadius: 10, 
    border: '1px solid #e5e7eb', 
    cursor: 'pointer' 
  },
};

function choosePreferredVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;
  const preferredKeywords = ['Google UK English Female', 'Google UK English', 'English (United Kingdom)', 'en-US', 'female'];
  for (const kw of preferredKeywords) {
    const found = voices.find(v => 
      (v.name && v.name.toLowerCase().includes(kw.toLowerCase())) || 
      (v.lang && v.lang.toLowerCase().includes(kw.toLowerCase()))
    );
    if (found) return found;
  }
  const enVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('en'));
  if (enVoice) return enVoice;
  return voices[0] || null;
}

const TalkySortWorld: React.FC = () => {
  const [page, setPage] = useState<'home' | 'game' | 'reward'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [message, setMessage] = useState<string>("Hi! I'm Talky - let's sort!");
  const [muted, setMuted] = useState<boolean>(false);
  const [voice, setVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [shuffledItems, setShuffledItems] = useState<Item[]>([]);
  const [placedCorrect, setPlacedCorrect] = useState<{ [key: string]: boolean }>({});
  const [score, setScore] = useState<number>(0);
  const [stars, setStars] = useState<number>(() => Number(localStorage.getItem('talkysort_stars') || 0));
  const [selectedItemForTap, setSelectedItemForTap] = useState<string | null>(null);

  const preloadedSoundsRef = useRef<Map<string, HTMLAudioElement>>(new Map());

  useEffect(() => {
    const paths: string[] = [];
    Object.values(CATEGORY_CONFIGS).forEach(cat => 
      cat.items.forEach(it => { 
        if (it.sound) paths.push(it.sound); 
      })
    );
    paths.forEach(p => {
      try {
        const a = new Audio(p);
        a.preload = 'auto';
        preloadedSoundsRef.current.set(p, a);
      } catch (e) {
        // ignore
      }
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    function load() {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length) setVoice(choosePreferredVoice(voices));
    }
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => { 
      try { 
        window.speechSynthesis.onvoiceschanged = null; 
      } catch (e) {} 
    };
  }, []);

  const speak = useCallback((txt: string) => {
    if (muted) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.rate = 0.92;
      u.pitch = 1.15;
      if (voice) u.voice = voice;
      window.speechSynthesis.speak(u);
    } catch (e) {
      // ignore
    }
  }, [muted, voice]);

  const playSound = useCallback((path: string) => {
    if (muted || !path) return;
    try {
      const a = preloadedSoundsRef.current.get(path);
      if (a) {
        a.currentTime = 0;
        a.play().catch(() => {});
      } else {
        const b = new Audio(path);
        b.play().catch(() => {});
      }
    } catch (e) {}
  }, [muted]);

  const speakAndPlay = useCallback((item: Item) => {
    if (!item) return;
    if (item.soundText) speak(`${item.name} says ${item.soundText}`);
    if (item.sound) playSound(item.sound);
  }, [speak, playSound]);

  function startCategory(key: string) {
    const cfg = CATEGORY_CONFIGS[key];
    if (!cfg) return;
    const arr = cfg.items.map(i => ({ ...i }));
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setSelectedCategory(key);
    setShuffledItems(arr);
    setPlacedCorrect({});
    setScore(0);
    setPage('game');
    setMessage(`Let's sort ${cfg.title}! Drag each item into the right box.`);
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, itemId: string) => {
    e.dataTransfer.setData('text/plain', itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const allowDrop = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  const handleDropToZone = (e: React.DragEvent<HTMLDivElement>, zoneId: string) => {
    e.preventDefault();
    const itemId = e.dataTransfer.getData('text/plain');
    if (!itemId) return;
    processDrop(itemId, zoneId);
  };

  const handleItemTap = (itemId: string) => {
    setSelectedItemForTap(itemId);
    const it = (CATEGORY_CONFIGS[selectedCategory || ''] || {}).items?.find(x => x.id === itemId);
    if (it) speak(`${it.name} selected. Now tap the correct box.`);
  };

  const handleZoneTap = (zoneId: string) => {
    if (!selectedItemForTap) return;
    processDrop(selectedItemForTap, zoneId);
    setSelectedItemForTap(null);
  };

  const processDrop = (itemId: string, zoneId: string) => {
    if (!selectedCategory) return;
    const cfg = CATEGORY_CONFIGS[selectedCategory];
    const item = cfg.items.find(it => it.id === itemId);
    if (!item) return;
    if (placedCorrect[itemId]) return;

    if (item.target === zoneId) {
      setPlacedCorrect(prev => ({ ...prev, [itemId]: true }));
      setScore(prev => prev + 1);
      setStars(prev => {
        const next = prev + 1;
        try { 
          localStorage.setItem('talkysort_stars', String(next)); 
        } catch (e) {}
        return next;
      });
      const praise = getRandomPraise();
      setMessage(praise);
      speakAndPlay(item);
    } else {
      setMessage('Hmm - try again!');
      speak('Try again - you can do it!');
    }
  };

  useEffect(() => {
    if (page === 'game' && selectedCategory) {
      const total = CATEGORY_CONFIGS[selectedCategory].items.length;
      const correct = Object.keys(placedCorrect).length;
      if (correct >= total && total > 0) {
        const t = setTimeout(() => { 
          setPage('reward'); 
          setMessage('Wonderful! You finished this round!'); 
        }, 600);
        return () => clearTimeout(t);
      }
    }
  }, [placedCorrect, page, selectedCategory]);

  function getRandomPraise(): string {
    const list = ['Yay! Great job!', 'Awesome! You did it!', 'Wow - that is perfect!', 'Brilliant! Keep going!'];
    return list[Math.floor(Math.random() * list.length)];
  }

  function resetToHome() {
    setPage('home');
    setSelectedCategory(null);
    setShuffledItems([]);
    setPlacedCorrect({});
    setScore(0);
    setMessage("Hi! I'm Talky - let's sort!");
  }

  const renderHome = () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
        <div style={S.card}>
          <h2 style={{ margin: 0 }}>Choose a sorting world</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
            {Object.keys(CATEGORY_CONFIGS).map(key => (
              <button key={key} style={S.bigButton} onClick={() => startCategory(key)}>
                <div style={{ fontSize: 28 }}>{getCategoryEmoji(key)}</div>
                <div style={{ fontWeight: 600 }}>{CATEGORY_CONFIGS[key].title}</div>
              </button>
            ))}
          </div>
          <div style={S.footerTip}>Tip: Keep the sound on for Talky's encouragement, or toggle mute below.</div>
        </div>

        <div style={{ ...S.card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 88, height: 88, borderRadius: 999, background: 'linear-gradient(135deg,#e9d5ff,#c7a8ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>🤖</div>
          <h3 style={{ margin: 0 }}>Talky - Your friendly guide</h3>
          <p style={{ margin: 0, color: '#374151' }}>{message}</p>
          <div style={{ marginTop: 8 }}>
            <button onClick={() => setMuted(m => !m)} style={{ ...S.btnSecondary }}>
              {muted ? '🔇 Unmute' : '🔊 Mute'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderGame = () => {
    if (!selectedCategory) return null;
    const cfg = CATEGORY_CONFIGS[selectedCategory];
    const available = shuffledItems.filter(it => !placedCorrect[it.id]);

    const counts: { [key: string]: number } = {};
    cfg.zones.forEach(z => counts[z.id] = 0);
    Object.keys(placedCorrect).forEach(pid => {
      const it = cfg.items.find(x => x.id === pid);
      if (it) counts[it.target] = (counts[it.target] || 0) + 1;
    });

    return (
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, alignItems: 'start' }}>
        <div style={{ ...S.card, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 72, height: 72, borderRadius: 999, background: 'linear-gradient(135deg,#ede9fe,#c4b5fd)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🤖</div>
          <div style={{ textAlign: 'center' }}>{message}</div>
          <div>Stars: <span style={{ background: '#fde68a', padding: '4px 8px', borderRadius: 8 }}>{stars}</span></div>
        </div>

        <div>
          <div style={{ ...S.card, marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>Drag each item into the correct box</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {available.map(it => (
                <div 
                  key={it.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, it.id)}
                  onClick={() => handleItemTap(it.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleItemTap(it.id); }}
                  style={{ ...S.item, opacity: placedCorrect[it.id] ? 0.45 : 1 }}
                >
                  <div style={{ fontSize: 28 }}>{it.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{it.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cfg.zones.length}, 1fr)`, gap: 12 }}>
            {cfg.zones.map(zone => (
              <div 
                key={zone.id} 
                onDragOver={allowDrop} 
                onDrop={(e) => handleDropToZone(e, zone.id)} 
                onClick={() => handleZoneTap(zone.id)} 
                style={S.zone}
              >
                <div style={{ fontWeight: 700 }}>{zone.label}</div>
                <div style={{ color: '#6b7280', fontSize: 12 }}>Placed: {counts[zone.id]}</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                  {Object.keys(placedCorrect).map(pid => {
                    const it = cfg.items.find(x => x.id === pid);
                    if (it && it.target === zone.id) {
                      return <div key={pid} style={{ fontSize: 22 }}>{it.emoji}</div>;
                    }
                    return null;
                  })}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 12 }}>
            <div>Score: {score} / {cfg.items.length}</div>
          </div>
        </div>
      </div>
    );
  };

  const renderReward = () => (
    <div style={{ ...S.card, textAlign: 'center' }}>
      <div style={{ fontSize: 48 }}>🎉</div>
      <h2>Wonderful!</h2>
      <p>You earned <b>{score}</b> star{score === 1 ? '' : 's'} this round.</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button onClick={() => startCategory(selectedCategory!)} style={S.btnPrimary}>Play again</button>
        <button onClick={resetToHome} style={S.btnSecondary}>Home</button>
      </div>
      <div style={{ marginTop: 12, color: '#6b7280' }}>
        Stickers unlocked: {'⭐'.repeat(Math.min(5, score))}
      </div>
    </div>
  );

  return (
    <div style={S.container}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <header style={S.header}>
          <h1 style={{ margin: 0 }}>TalkySort World</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 13 }}>Stars</div>
            <div style={{ background: '#fde68a', padding: '6px 10px', borderRadius: 999 }}>{stars}</div>
          </div>
        </header>

        <main style={{ marginTop: 12 }}>
          {page === 'home' && renderHome()}
          {page === 'game' && selectedCategory && renderGame()}
          {page === 'reward' && renderReward()}
        </main>

        <footer style={{ marginTop: 18, color: '#6b7280', fontSize: 13 }}>
          Made with care - customizable and sensory-friendly. Place sound files in /public/sounds/ (e.g. /public/sounds/cow.mp3). 
          The app will silently ignore missing sound files.
        </footer>
      </div>
    </div>
  );
};

function getCategoryEmoji(key: string): string {
  switch (key) {
    case 'Animals': return '🐾';
    case 'Food': return '🍽️';
    case 'Emotions': return '🙂';
    case 'Toys': return '🧸';
    default: return '❓';
  }
}

const root = createRoot(document.getElementById('root')!);
root.render(
  <StrictMode>
    <TalkySortWorld />
  </StrictMode>,
);

export default TalkySortWorld;