import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cx = (...cls) => cls.filter(Boolean).join(" ");

const theme = {
  Anushi: {
    bg: "from-pink-100 via-rose-100 to-pink-50",
    btn: "bg-pink-500 hover:bg-pink-600",
    accent: "text-pink-600",
    gift: { base: "#FF7EB6", ribbon: "#F43F5E" },
  },
  Anushka: {
    bg: "from-indigo-100 via-violet-100 to-fuchsia-50",
    btn: "bg-violet-500 hover:bg-violet-600",
    accent: "text-violet-600",
    gift: { base: "#9B8CFF", ribbon: "#7C3AED" },
  },
};

export default function BrotherSisterGiftApp() {
  const [stage, setStage] = useState("splash");
  const [progress, setProgress] = useState(0);
  const [name, setName] = useState(null);
  const [giftOpened, setGiftOpened] = useState(false);

  useEffect(() => {
    if (stage !== "splash") return;
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 2));
    }, 100);
    return () => clearInterval(id);
  }, [stage]);

  useEffect(() => {
    if (stage === "splash" && progress >= 100) {
      const t = setTimeout(() => setStage("choose"), 400);
      return () => clearTimeout(t);
    }
  }, [progress, stage]);

  const palette = theme[name] || theme.Anushi;

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-2 sm:p-6">
      <div className="relative w-[390px] h-[844px] rounded-[2rem] shadow-xl overflow-hidden border border-black/10 bg-white">
        <div className={cx("absolute inset-0 bg-gradient-to-b", palette.bg)} />

        <AnimatePresence mode="wait">
          {stage === "splash" && <Splash key="splash" progress={progress} onSkip={() => setStage("choose")} />}

          {stage === "choose" && (
            <ChooseScreen
              key="choose"
              onPick={(n) => {
                setName(n);
                setGiftOpened(false);
                setStage("gift");
              }}
            />
          )}

          {stage === "gift" && (
            <GiftScreen
              key="gift"
              name={name}
              giftOpened={giftOpened}
              setGiftOpened={setGiftOpened}
              onFinish={() => setStage("final")}
            />
          )}

          {stage === "final" && (
            <FinalScreen
              key="final"
              name={name}
              onRestart={() => {
                setStage("choose");
                setName(null);
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Splash({ progress, onSkip }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 flex flex-col items-center justify-center p-6">
      <motion.div className="relative w-64 h-40" initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 120, damping: 12 }}>
        <CartoonFight />
      </motion.div>

      <div className="w-72 mt-8">
        <div className="w-full h-3 bg-white/60 rounded-full overflow-hidden shadow-inner">
          <motion.div className="h-full bg-black/80" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ ease: "easeInOut" }} />
        </div>
        <div className="text-xs mt-2 text-black/70 text-center tracking-wider">Loading... {progress}%</div>
      </div>

      <button onClick={onSkip} className="mt-6 text-[11px] underline text-black/60 hover:text-black">skip</button>
    </motion.div>
  );
}

function ChooseScreen({ onPick }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute inset-0 p-6 flex flex-col">
      <header className="pt-6 pb-3">
        <h1 className="text-2xl font-bold text-center">Choose Your Magical Gift 🎁</h1>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center gap-5">
        <motion.button onClick={() => onPick("Anushi")} className="w-60 py-4 rounded-2xl shadow-lg text-white font-semibold tracking-wide bg-pink-500 hover:bg-pink-600 active:scale-95" whileTap={{ scale: 0.97 }}>Anushi</motion.button>

        <motion.button onClick={() => onPick("Anushka")} className="w-60 py-4 rounded-2xl shadow-lg text-white font-semibold tracking-wide bg-violet-500 hover:bg-violet-600 active:scale-95" whileTap={{ scale: 0.97 }}>Anushka</motion.button>
      </div>
    </motion.div>
  );
}

function GiftScreen({ name, giftOpened, setGiftOpened, onFinish }) {
  const palette = theme[name] || theme.Anushi;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 p-6 flex flex-col">
      <header className="pt-5 pb-2">
        <h2 className={cx("text-xl font-semibold text-center", palette.accent)}>{giftOpened ? "Surprise Unwrapped!" : "Open your gift"}</h2>
      </header>

      <div className="flex-1 flex items-center justify-center">
        <motion.div initial={{ scale: 0.9, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 120, damping: 12 }} className="relative">
          <GiftSVG baseColor={palette.gift.base} ribbonColor={palette.gift.ribbon} open={giftOpened} onClick={() => { if (giftOpened) return; setGiftOpened(true); }} />

          <AnimatePresence>
            {giftOpened && name === "Anushi" && (
              <motion.div key="confetti" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 pointer-events-none"><ConfettiEmojis /></motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {giftOpened && name === "Anushi" && (
          <motion.div key="anushi-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="pb-6 flex flex-col items-center gap-3">
            <div className="flex items-end gap-6"><FlowerSVG /><TeddySVG /></div>
            <p className="text-center text-sm mt-2">Dear <span className="font-semibold">Anushi</span>, wishing you endless smiles, sweet surprises, and lots of love! 💖</p>
            <button onClick={onFinish} className="mt-2 text-xs underline opacity-80 hover:opacity-100">continue</button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {giftOpened && name === "Anushka" && (
          <motion.div key="anushka-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="pb-6 flex flex-col items-center gap-3">
            <BrotherSisterLove onClose={onFinish} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FinalScreen({ name, onRestart }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 p-6 flex flex-col items-center justify-center text-center">
      <motion.div initial={{ y: 20 }} animate={{ y: 0 }}>
        <h3 className="text-2xl font-bold">With love, from your brother 💙</h3>
        <p className="mt-3 text-sm opacity-80">{name === "Anushka" ? "A warm shower of love and blessings for you!" : "Flowers, teddy cuddles, and the happiest vibes!"}</p>
      </motion.div>

      <motion.button whileTap={{ scale: 0.97 }} onClick={onRestart} className="mt-8 px-5 py-3 rounded-2xl bg-black text-white shadow-lg">Play again</motion.button>
    </motion.div>
  );
}

function BrotherSisterLove({ onClose }) {
  const [throwKey, setThrowKey] = useState(0);

  useEffect(() => {
    setThrowKey((k) => k + 1);
  }, []);

  return (
    <div className="flex flex-col items-center w-full">
      <div className="relative w-full flex items-center justify-center gap-8">
        <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 120 }}>
          <BrotherSVG />
        </motion.div>

        <motion.div initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 120 }}>
          <SisterSVG />
        </motion.div>

        <motion.div key={throwKey} initial={{ x: -80, y: -10, scale: 0.8, opacity: 0 }} animate={{ x: 80, y: -10, scale: 1, opacity: 1 }} transition={{ duration: 1.6, ease: "easeInOut" }} className="absolute">
          <div className="text-3xl">💖</div>
        </motion.div>
      </div>

      <p className="text-center text-sm mt-4">Dear <span className="font-semibold">Anushka</span>, here’s a heart full of love from your brother 💜✨</p>
      <button onClick={onClose} className="mt-4 px-4 py-2 rounded-xl bg-violet-600 text-white shadow hover:bg-violet-700">Continue</button>
    </div>
  );
}

function BrotherSVG() {
  return (
    <svg viewBox="0 0 100 100" className="w-20 h-20">
      <circle cx="50" cy="50" r="40" fill="#60A5FA" />
      <circle cx="40" cy="45" r="6" fill="#111827" />
      <circle cx="60" cy="45" r="6" fill="#111827" />
      <rect x="40" y="65" width="20" height="5" rx="2" fill="#111827" />
    </svg>
  );
}

function SisterSVG() {
  return (
    <svg viewBox="0 0 100 100" className="w-20 h-20">
      <circle cx="50" cy="50" r="40" fill="#F9A8D4" />
      <circle cx="40" cy="45" r="6" fill="#111827" />
      <circle cx="60" cy="45" r="6" fill="#111827" />
      <rect x="40" y="65" width="20" height="5" rx="2" fill="#111827" />
    </svg>
  );
}

function CartoonFight() {
  return (
    <svg viewBox="0 0 320 200" className="w-full h-full">
      <g opacity="0.1"><HeartsScatter /></g>

      <g>
        <circle cx="90" cy="110" r="36" fill="#FFC1D6" />
        <circle cx="75" cy="95" r="8" fill="#FF9AC1" />
        <circle cx="105" cy="95" r="8" fill="#FF9AC1" />
        <circle cx="80" cy="115" r="4" fill="#333" />
        <circle cx="100" cy="115" r="4" fill="#333" />
        <rect x="83" y="125" width="14" height="4" rx="2" fill="#333" />
        <rect x="120" y="80" width="70" height="10" rx="5" fill="#7C3AED" />
      </g>

      <g>
        <circle cx="230" cy="110" r="36" fill="#A5B4FF" />
        <circle cx="215" cy="95" r="8" fill="#7AA3FF" />
        <circle cx="245" cy="95" r="8" fill="#7AA3FF" />
        <circle cx="220" cy="115" r="4" fill="#333" />
        <circle cx="240" cy="115" r="4" fill="#333" />
        <rect x="223" y="125" width="14" height="4" rx="2" fill="#333" />
        <rect x="130" y="60" width="70" height="10" rx="5" fill="#F43F5E" />
      </g>

      <Star cx={160} cy={95} r={8} fill="#FDBA74" />
    </svg>
  );
}

function HeartsScatter() {
  const pts = [[30, 30], [290, 25], [300, 160], [40, 170], [160, 15], [160, 185]];
  return (
    <g>
      {pts.map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y} c 10 -20, 40 -20, 40 5 c 0 25 -40 40 -40 40 c 0 0 -40 -15 -40 -40 c 0 -25 30 -25 40 -5z`} fill="#EF4444" />
      ))}
    </g>
  );
}

function Star({ cx, cy, r = 6, fill = "#F59E0B" }) {
  const points = Array.from({ length: 5 }, (_, i) => {
    const angle = ((i * 72 - 90) * Math.PI) / 180;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return `${x},${y}`;
  }).join(" ");
  return <polygon points={points} fill={fill} opacity="0.9" />;
}

function GiftSVG({ baseColor = "#FF7EB6", ribbonColor = "#F43F5E", open = false, onClick }) {
  return (
    <motion.svg onClick={onClick} whileHover={{ y: -3 }} className="w-56 h-56 cursor-pointer drop-shadow-xl" viewBox="0 0 220 220">
      <motion.rect x="40" y="80" width="140" height="100" rx="16" fill={baseColor} initial={false} animate={{ y: open ? 8 : 0 }} transition={{ type: "spring", stiffness: 200, damping: 18 }} />

      <rect x="105" y="80" width="10" height="100" rx="5" fill={ribbonColor} />
      <rect x="40" y="120" width="140" height="12" rx="6" fill={ribbonColor} />

      <motion.g initial={false} animate={{ y: open ? -40 : 0, rotate: open ? -10 : 0, transformOrigin: "110px 80px" }} transition={{ type: "spring", stiffness: 160, damping: 16 }}>
        <rect x="30" y="60" width="160" height="30" rx="12" fill={baseColor} />
        <path d="M110 60c-30-40-60 0-20 15c10 4 20-5 20-5z" fill={ribbonColor} />
        <path d="M110 60c30-40 60 0 20 15c-10 4-20-5-20-5z" fill={ribbonColor} />
        <circle cx="110" cy="70" r="6" fill={ribbonColor} />
      </motion.g>

      {!open && <motion.g animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 1.2 }}><Star cx={50} cy={60} r={5} /><Star cx={180} cy={65} r={6} /></motion.g>}
    </motion.svg>
  );
}

function ConfettiEmojis() {
  const items = ["🌸", "💖", "🎉", "✨", "🧸", "🌷", "💐", "🫶"];
  const clouds = Array.from({ length: 12 }, (_, i) => ({ id: i, x: (i * 8 + (i % 3) * 7) % 100, delay: (i % 5) * 0.2, emo: items[i % items.length] }));
  return (
    <div className="absolute inset-0">
      {clouds.map((c) => (
        <motion.div key={c.id} className="absolute text-xl select-none" style={{ left: `${c.x}%` }} initial={{ y: -10, opacity: 0 }} animate={{ y: 220, opacity: [0, 1, 1, 0] }} transition={{ duration: 2.6, delay: c.delay, repeat: Infinity, repeatDelay: 0.3 }}>{c.emo}</motion.div>
      ))}
    </div>
  );
}

function FlowerSVG() {
  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24">
      <circle cx="60" cy="60" r="8" fill="#F59E0B" />
      {[0, 60, 120, 180, 240, 300].map((a, i) => (
        <ellipse key={i} cx={60 + 24 * Math.cos((a * Math.PI) / 180)} cy={60 + 24 * Math.sin((a * Math.PI) / 180)} rx="14" ry="8" fill="#F472B6" opacity="0.9" />
      ))}
      <rect x="57" y="68" width="6" height="40" rx="3" fill="#16A34A" />
      <ellipse cx="48" cy="100" rx="10" ry="6" fill="#22C55E" />
      <ellipse cx="72" cy="105" rx="10" ry="6" fill="#22C55E" />
    </svg>
  );
}

function TeddySVG() {
  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24">
      <circle cx="38" cy="34" r="12" fill="#F59E0B" opacity="0.8" />
      <circle cx="82" cy="34" r="12" fill="#F59E0B" opacity="0.8" />
      <circle cx="60" cy="48" r="26" fill="#FDBA74" />
      <circle cx="60" cy="54" r="12" fill="#FED7AA" />
      <circle cx="50" cy="44" r="3" fill="#111827" />
      <circle cx="70" cy="44" r="3" fill="#111827" />
      <circle cx="60" cy="56" r="3" fill="#7C2D12" />
      <ellipse cx="60" cy="88" rx="28" ry="24" fill="#FDBA74" />
      <circle cx="42" cy="86" r="10" fill="#F59E0B" />
      <circle cx="78" cy="86" r="10" fill="#F59E0B" />
    </svg>
  );
}
