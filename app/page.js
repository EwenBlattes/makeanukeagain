"use client";
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MANA_Game() {
  const [clicks, setClicks] = useState(0);
  const [globalClicks, setGlobalClicks] = useState(0);
  const [projectiles, setProjectiles] = useState([]);
  const [isNuking, setIsNuking] = useState(false);
  const [explosions, setExplosions] = useState([]);
  const [targetHit, setTargetHit] = useState(false);
  const [fireworks, setFireworks] = useState([]);
  const [showCongrats, setShowCongrats] = useState(false);
  const [nukeCount, setNukeCount] = useState(0);
  const [paypalHover, setPaypalHover] = useState(false);
  const [escapingStars, setEscapingStars] = useState([]);
  const targetHitTimeoutRef = useRef(null);

  const TARGET = 1000000000;
  const items = ["🦅", "🦅", "💵", "💰", "🏢", "🎩", "🍔", "📺", "🚀", "⭐", "💎", "📁", "📂", "📄"];

  useEffect(() => {
    // Récupérer les stats au chargement
    const saved = JSON.parse(localStorage.getItem('mana-player') || '{ "clicks": 0 }');
    setClicks(saved.clicks);
    updateGlobalStats();
    const interval = setInterval(updateGlobalStats, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Déclencher les feux d'artifice chaque 1000 clics
    if (clicks > 0 && clicks % 1000 === 0) {
      // Créer 8 feux d'artifice autour du compteur
      const newFireworks = Array.from({ length: 8 }, (_, i) => ({
        id: Math.random(),
        angle: (i / 8) * Math.PI * 2
      }));
      setFireworks(newFireworks);

      // Supprimer les feux d'artifice après 1 seconde
      setTimeout(() => setFireworks([]), 1000);
    }
  }, [clicks]);

  useEffect(() => {
    // Félicitations au 100ème clic
    if (clicks === 100) {
      setShowCongrats(true);
      setTimeout(() => setShowCongrats(false), 3000);
    }
  }, [clicks]);

  const updateGlobalStats = async () => {
    try {
      const res = await fetch('/api/stats');
      if (!res.ok) throw new Error('Failed to fetch stats');
      const data = await res.json();
      setGlobalClicks(data.total || 0);
      if ((data.total || 0) >= TARGET && !isNuking) triggerNuke();
    } catch (e) {
      console.error("Sync error:", e);
      setGlobalClicks(0);
    }
  };

  const triggerNuke = async () => {
    setIsNuking(true);
    setNukeCount(prev => prev + 1);

    // Réinitialiser le compteur global
    setGlobalClicks(0);

    // Appel API pour réinitialiser la base de données
    try {
      await fetch('/api/reset-nuke', { method: 'POST' });
    } catch (e) { console.error("Reset error"); }

    setTimeout(() => { setIsNuking(false); }, 5000);
  };

  const handleLevel = () => Math.floor(clicks / 100) + 1;

  const handleClick = async () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);
    localStorage.setItem('mana-player', JSON.stringify({ clicks: newClicks }));

    // Flash brightness instantané au clic
    clearTimeout(targetHitTimeoutRef.current);
    setTargetHit(true);
    targetHitTimeoutRef.current = setTimeout(() => setTargetHit(false), 20);

    // Animation projectile local
    const id = Math.random();
    const item = items[Math.floor(Math.random() * items.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = 500;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    setProjectiles(prev => [...prev, { id, item, flag: "🇫🇷", x, y }]);

    // Explosion quand l'objet touche le centre
    setTimeout(() => {
      const explosionId = Math.random();
      setExplosions(prev => [...prev, { id: explosionId }]);
      setTimeout(() => setExplosions(p => p.filter(x => x.id !== explosionId)), 600);
    }, 800);

    setTimeout(() => setProjectiles(p => p.filter(x => x.id !== id)), 1800);

    // Envoi backend
    fetch('/api/click', { method: 'POST' });

    // Mettre à jour les stats immédiatement
    setTimeout(() => updateGlobalStats(), 100);
  };


  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden flex flex-col items-center justify-between p-6 pt-20 md:pt-6 text-black md:justify-between md:flex-col md:p-6">
      
      {/* Bouton Macarena */}
      <div className="absolute top-4 right-4 z-50 flex flex-col items-center">
        <a
          href="https://youtu.be/c2u199tbp7A?si=3nzu8YXM7drffNrq"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-red-600 text-white px-4 py-2 border-2 border-red-600 font-bold uppercase text-xs hover:bg-red-700 transition-colors"
        >
          Macarena
        </a>
        <p className="text-[10px] text-gray-600 mt-1">Listen to the music</p>
      </div>


      {/* Explosion Nuke */}
      <AnimatePresence>
        {isNuking && (
          <>
            {/* Flash blanc intense */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.8, 1, 0] }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 z-[100] bg-white"
            />

            {/* Onde de choc */}
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 1.2 }}
              className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 z-[99] w-20 h-20 border-4 border-yellow-500 rounded-full"
            />

            {/* Champignon atomique */}
            <motion.div
              initial={{ y: 200, opacity: 0, scale: 0 }}
              animate={{ y: -100, opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[98]"
            >
              <div className="text-9xl">☢️</div>
            </motion.div>

            {/* Particules/Débris */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos((i / 12) * Math.PI * 2) * 400,
                  y: Math.sin((i / 12) * Math.PI * 2) * 400,
                  opacity: 0,
                  scale: 0
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 z-[97] text-4xl"
              >
                💥
              </motion.div>
            ))}

            {/* Secousses/Vibrations */}
            <motion.div
              initial={{ x: 0, y: 0 }}
              animate={{
                x: [0, -10, 10, -10, 10, 0],
                y: [0, -5, 5, -5, 5, 0]
              }}
              transition={{ duration: 0.6, repeat: 3 }}
              className="absolute inset-0 z-[95] pointer-events-none"
            />

            {/* Écran final avec message */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="absolute inset-0 z-[101] bg-black flex flex-col items-center justify-center"
            >
              <motion.h2
                animate={{ scale: [0.5, 1.2, 1] }}
                transition={{ duration: 0.8 }}
                className="text-9xl font-black italic text-white drop-shadow-lg mb-4"
              >
                💣 BOOM! 💣
              </motion.h2>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-3xl font-bold text-red-500 uppercase"
              >
                REBOOTING SYSTEM...
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Félicitations 100 clics */}
      <AnimatePresence>
        {showCongrats && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="text-center">
              <h2 className="text-7xl font-black mb-4">🎉</h2>
              <p className="text-4xl font-black text-red-600 mb-2">CONGRATULATIONS!</p>
              <p className="text-2xl font-bold text-black">You reached 100 clicks!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barre Mondiale */}
      <div className="w-full max-w-2xl text-center z-10 px-2">
        <h1 className="responsive-score font-black uppercase italic mb-2 md:mb-4 tracking-tighter text-red-600">
          {globalClicks.toLocaleString()} / 1,000,000,000
        </h1>
        <div className="w-full h-8 md:h-12 bg-gray-100 border-2 md:border-4 border-black relative">
          <motion.div
            className="h-full bg-red-600"
            animate={{ width: `${(globalClicks / TARGET) * 100}%` }}
          />
        </div>
        <p className="text-red-600 font-bold animate-pulse mt-1 md:mt-2 uppercase text-[10px] md:text-sm">
          {Math.round((globalClicks / TARGET) * 100)}% - Activate Nuke
        </p>
      </div>

      {/* Cible Centrale */}
      <div className="relative flex flex-col items-center justify-center">
        <AnimatePresence>
          {projectiles.map(p => (
            <motion.div
              key={p.id}
              initial={{
                x: p.x,
                y: p.y,
                opacity: 0
              }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              exit={{ scale: 3, opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="absolute z-10 text-7xl flex items-center"
            >
              {p.item}
            </motion.div>
          ))}
        </AnimatePresence>

        <motion.button
          onClick={handleClick}
          whileMouseDown={{ scale: 0.85 }}
          animate={{
            scale: targetHit ? 0.92 : 1,
            borderColor: targetHit ? "#ff0000" : "#000000",
            boxShadow: targetHit ? "0 0 30px 10px rgba(255, 0, 0, 0.8)" : "0 0 0 0 rgba(0, 0, 0, 0)"
          }}
          transition={{ type: "spring", stiffness: 650, damping: 10 }}
          className="relative z-20 w-64 h-64 rounded-full border-[10px] border-black overflow-hidden bg-gray-50 shadow-2xl transition-all"
        >
          <motion.img
            src="/usa_president.jpg"
            className="w-full h-full object-cover grayscale"
            alt="Donald Trump - Click target for Make a Nuke Again satirical clicker game"
            animate={{
              filter: targetHit ? "brightness(2.2)" : "brightness(1)"
            }}
            transition={{ type: "spring", stiffness: 650, damping: 10 }}
          />

          {/* Explosions */}
          <AnimatePresence>
            {explosions.map(exp => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 1, scale: 0 }}
                animate={{ opacity: 0, scale: 4 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 flex items-center justify-center text-9xl pointer-events-none"
              >
                💥
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Instructions - Desktop only */}
      <div className="hidden md:block text-center z-10 max-w-2xl">
        <p className="text-sm uppercase font-bold text-gray-600 mb-1">⚠️ Satirical joke ⚠️</p>
        <p className="text-lg font-black uppercase mb-1">CLICK ON TRUMP</p>
        <p className="text-sm font-bold text-red-600">To reach 1,000,000,000 clicks and get the nuke</p>
      </div>

      {/* Instructions - Mobile (in flow) */}
      <div className="md:hidden text-center z-10 max-w-2xl px-4">
        <p className="text-[10px] uppercase font-bold text-gray-600 mb-1">⚠️ Satirical joke ⚠️</p>
        <p className="text-sm font-black uppercase mb-1">CLICK ON TRUMP</p>
        <p className="text-[10px] font-bold text-red-600">To reach 1B clicks and get the nuke</p>
      </div>

      {/* Stats Persos - Desktop only */}
      <div className="hidden md:block relative w-full max-w-md z-10">
        <p className="text-xs text-gray-600 mb-2 text-center">Your clicks are saved only in your browser's local storage.</p>
        <div className="bg-black text-white p-6 border-t-[10px] border-red-600">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[10px] uppercase opacity-60">Personal Contribution</p>
            <p className="text-4xl font-black">{clicks.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase opacity-60">Rank</p>
            <p className="text-xl font-bold uppercase italic">Lv.{handleLevel()}</p>
          </div>
        </div>

        {/* Fireworks animation */}
        <AnimatePresence>
          {fireworks.map(fw => (
            <motion.div
              key={fw.id}
              initial={{
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1
              }}
              animate={{
                x: Math.cos(fw.angle) * 80,
                y: Math.sin(fw.angle) * 80,
                opacity: 0,
                scale: 0
              }}
              transition={{ duration: 0.8 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl pointer-events-none"
            >
              ✨
            </motion.div>
          ))}
        </AnimatePresence>
        </div>
      </div>

      {/* PayPal Donate Button - Desktop (fixed) */}
      <motion.div
        className="hidden md:flex fixed bottom-6 left-32 z-10 flex-col items-center"
        onHoverStart={() => {
          setPaypalHover(true);
          // Créer des étoiles qui s'échappent
          const newStars = Array.from({ length: 6 }, (_, i) => ({
            id: Math.random(),
            angle: (i / 6) * Math.PI * 2
          }));
          setEscapingStars(newStars);
          setTimeout(() => setEscapingStars([]), 800);
        }}
        onHoverEnd={() => setPaypalHover(false)}
        animate={{
          scale: paypalHover ? 1.1 : 1,
          filter: paypalHover ? "brightness(1.2)" : "brightness(1)"
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <p className="text-sm text-gray-600 mb-2 text-center">Give your money so that capitalism can continue</p>
        {/* Étoiles qui s'échappent */}
        <AnimatePresence>
          {escapingStars.map(star => (
            <motion.div
              key={star.id}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(star.angle) * 120,
                y: Math.sin(star.angle) * 120,
                opacity: 0,
                scale: 0,
                rotate: Math.random() * 360
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl pointer-events-none"
            >
              ⭐
            </motion.div>
          ))}
        </AnimatePresence>

        <form action="https://www.paypal.com/donate" method="post" target="_blank">
          <input type="hidden" name="hosted_button_id" value="3HU26LZ73WNMU" />
          <button
            type="submit"
            className="cursor-pointer hover:drop-shadow-lg transition-all bg-none border-none p-0"
          >
            <img
              src="/donate.jpg"
              alt="Donate to Make a Nuke Again - Support the satirical Trump clicker game via PayPal"
              className="w-80 h-auto"
            />
          </button>
          <img alt="" border="0" src="https://www.paypal.com/en_FR/i/scr/pixel.gif" width="1" height="1" />
        </form>
      </motion.div>

      {/* Mobile Group (Personal Contribution + Nukes + Donate) - in flow */}
      <div className="md:hidden z-10 flex flex-col items-center gap-2 px-4">
        {/* Personal Contribution - Mobile */}
        <div className="bg-black text-white px-3 py-2 border-t-[6px] border-red-600">
          <p className="text-[8px] uppercase opacity-60">Personal Contribution</p>
          <p className="text-xl font-black">{clicks.toLocaleString()}</p>
        </div>

        {/* Nukes Activated - Mobile */}
        <div className="bg-red-600 text-white px-3 py-2 border-2 border-black font-bold text-center">
          <p className="text-[8px] uppercase opacity-80">Nukes</p>
          <p className="text-2xl font-black">☢️ {nukeCount}</p>
        </div>
      </div>

      {/* PayPal Donate Button - Mobile (in flow) */}
      <motion.div
        className="md:hidden z-10 flex flex-col items-center px-4"
        onHoverStart={() => {
          setPaypalHover(true);
          const newStars = Array.from({ length: 6 }, (_, i) => ({
            id: Math.random(),
            angle: (i / 6) * Math.PI * 2
          }));
          setEscapingStars(newStars);
          setTimeout(() => setEscapingStars([]), 800);
        }}
        onHoverEnd={() => setPaypalHover(false)}
        animate={{
          scale: paypalHover ? 1.1 : 1,
          filter: paypalHover ? "brightness(1.2)" : "brightness(1)"
        }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <p className="text-xs text-gray-600 mb-2 text-center">Give your money so that capitalism can continue</p>
        <AnimatePresence>
          {escapingStars.map(star => (
            <motion.div
              key={star.id}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{
                x: Math.cos(star.angle) * 120,
                y: Math.sin(star.angle) * 120,
                opacity: 0,
                scale: 0,
                rotate: Math.random() * 360
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl pointer-events-none"
            >
              ⭐
            </motion.div>
          ))}
        </AnimatePresence>

        <form action="https://www.paypal.com/donate" method="post" target="_blank">
          <input type="hidden" name="hosted_button_id" value="3HU26LZ73WNMU" />
          <button
            type="submit"
            className="cursor-pointer hover:drop-shadow-lg transition-all bg-none border-none p-0"
          >
            <img
              src="/donate.jpg"
              alt="Donate to Make a Nuke Again - Support the satirical Trump clicker game via PayPal"
              className="w-40 h-auto"
            />
          </button>
          <img alt="" border="0" src="https://www.paypal.com/en_FR/i/scr/pixel.gif" width="1" height="1" />
        </form>
      </motion.div>

      {/* Compteur Nuke - Desktop only */}
      <div className="hidden md:block absolute bottom-4 right-4 z-10 bg-red-600 text-white px-4 py-3 border-4 border-black font-bold text-center">
        <p className="text-[10px] uppercase opacity-80">Nukes Activated</p>
        <p className="text-5xl font-black">☢️ {nukeCount}</p>
      </div>
    </main>
  );
}