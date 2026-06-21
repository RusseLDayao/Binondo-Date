import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Play, Heart, MapPin, ArrowRight, ArrowLeft } from "lucide-react";

export default function BinondoNetflixDate() {
  const [step, setStep] = useState("intro");
  const [episode, setEpisode] = useState(0);
  const [liked, setLiked] = useState(false);

  const episodes = [
    {
      title: "Episode 1: Binondo Church ⛪",
      desc: "Where our story begins — quiet, soft, and full of meaning.",
      image:
        "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMdPj8kt4jfyZHnIOQpWgOY6EvsAxjTXQ6Wln7IHx44rJzfL0WchqrFhY6Gci9j6JgnyI9Xp5-UZvjXsrqlCt-4sdTWkK6K7NDg75R2cJR7RjXHgyCp1BtFl0WW4y_wEzTWMsya6p60xH8/s1600/P1160857.JPG",
      place: "Binondo Church",
    },
    {
      title: "Episode 2: Shanghai Fried Siopao 🥟",
      desc: "Sharing warm siopao, little smiles, and conversations I wish could last forever.Neon lights, slow steps, and moments we won’t forget.",
      image:
        "https://static.where-e.com/Philippines/Metro_Manila/San_Nicolas/Shanghai-Fried-Siopao_e4208d112a854c96f7351ed389ab0b36.jpg",
      place: "Ongpin Street",
    },
    {
      title: "Episode 3: Wong Kei Sugarcare Juice 🍹",
      desc: "Sweet sips, shared smiles, and laughter that made everything feel lighter.",
      image:
        "https://static.c.realme.com/PH/thread/647964300324078299.jpg.webp",
      place: "Hawker stall",
    },
        {
      title: "Episode 4: CHUANKEE Chinese Restaurant 🍜",
      desc: "Another stop in our journey—where food tasted better because it was shared with you.",
      image:
        "https://cdn.manilastandard.net/wp-content/uploads/2024/03/5-5chuan-kee.jpeg",
      place: "650 Ongpin St, Binondo, Manila, 1006 Metro Manila",
    },
            {
      title: "Episode 5: Beanstro Coffee Shop ☕",
      desc: "Coffee, quiet moments, and a conversation I didn’t want to end.",
      image:
        "https://www.rappler.com/tachyon/2024/10/Screen-Shot-2024-10-30-at-8.32.31-PM.png?fit=1024%2C980",
      place: "Tytana Street, Binondo, 1006 Metro Manila",
    },
  ];

  /* 🎬 Intro timer */
  useEffect(() => {
    if (step === "intro") {
      const t = setTimeout(() => setStep("start"), 2500);
      return () => clearTimeout(t);
    }
  }, [step]);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  /* ================= INTRO ================= */
  if (step === "intro") {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <motion.h1
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-red-600 text-6xl font-bold tracking-widest"
        >
          HELLO LOVE❤️
        </motion.h1>
      </div>
    );
  }

  /* ================= START ================= */
  if (step === "start") {
    return (
      <div className="h-screen bg-black text-white flex flex-col items-center justify-center text-center p-6">
        <h1 className="text-3xl font-bold">
          A Love Story in Binondo 💖
        </h1>

        <p className="text-gray-400 mt-2">
          1st Month Anniversary Special
        </p>

        <button
          onClick={() => setStep("episodes")}
          className="mt-6 bg-red-600 px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition"
        >
          <Play size={18} /> Play Story
        </button>
      </div>
    );
  }

  /* ================= EPISODES ================= */
  return (
    <div className="h-screen bg-black text-white flex flex-col">

      {/* Top Bar */}
      <div className="p-4 flex justify-between border-b border-white/10">
        <h2 className="font-bold tracking-wide">Binondo Date</h2>

        <button onClick={() => setLiked(!liked)}>
          <Heart
            className="text-pink-400"
            fill={liked ? "currentColor" : "none"}
          />
        </button>
      </div>

      {/* Episode Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={episode}
          className="flex-1 relative"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.6 }}
        >
          {/* Background Image */}
          {/* Background Image */}
          <motion.img
            key={episode}
            src={episodes[episode].image}
            alt={episodes[episode].title}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ duration: 0.8 }}
          />

          {/* Cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-end p-6">

            <p className="text-pink-400 text-sm">
              Episode {episode + 1}
            </p>

            <h1 className="text-3xl font-bold mt-1">
              {episodes[episode].title}
            </h1>

            <p className="text-gray-300 mt-2">
              {episodes[episode].desc}
            </p>

            <div className="flex items-center gap-2 text-gray-400 mt-2 text-sm">
              <MapPin size={14} />
              {episodes[episode].place}
            </div>

            {/* Controls */}
            <div className="flex gap-3 mt-6">

              {episode > 0 && (
                <button
                  onClick={() => setEpisode(episode - 1)}
                  className="bg-white/10 px-4 py-2 rounded-full flex items-center gap-1"
                >
                  <ArrowLeft size={16} /> Back
                </button>
              )}

              {episode < episodes.length - 1 ? (
                <button
                  onClick={() => setEpisode(episode + 1)}
                  className="bg-pink-600 px-5 py-2 rounded-full flex items-center gap-1"
                >
                  Next <ArrowRight size={16} />
                </button>
              ) : (
                <button
                  onClick={triggerConfetti}
                  className="bg-green-500 px-5 py-2 rounded-full"
                >
                  Finale 💖
                </button>
              )}
            </div>

          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}