import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function Surprise() {
  const [revealed, setRevealed] = useState(false);

  const handleSurprise = () => {
    setRevealed(true);

    confetti({
      particleCount: 180,
      spread: 100,
      origin: {
        y: 0.6,
      },
      colors: [
        "#fb7185",
        "#f472b6",
        "#fda4af",
        "#fecdd3",
        "#ffffff",
      ],
    });

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          x: 0.2,
          y: 0.7,
        },
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: {
          x: 0.8,
          y: 0.7,
        },
      });
    }, 400);
  };

  return (
    <section className="relative z-10 px-5 py-24">
      <div className="mx-auto max-w-3xl text-center">

        <div className="glass rounded-[2rem] p-8 sm:p-12">

          <motion.div
            animate={{
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="mb-6 text-6xl"
          >
            🎁
          </motion.div>

          <h2 className="text-3xl font-bold sm:text-4xl">
            One More Surprise
          </h2>

          <p className="mt-4 text-pink-100/60">
            ခလုတ်လေးကို နှိပ်ကြည့်ပါ ❤️
          </p>

          {!revealed && (
            <motion.button
              whileHover={{
                scale: 1.06,
              }}
              whileTap={{
                scale: 0.95,
              }}
              onClick={handleSurprise}
              className="mt-8 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-8 py-4 font-bold shadow-lg shadow-pink-500/30"
            >
              Open My Surprise 💝
            </motion.button>
          )}

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                className="mt-8 rounded-3xl border border-pink-300/20 bg-pink-500/10 p-6 sm:p-8"
              >
                <div className="mb-4 text-5xl">
                  💖
                </div>

                <h3 className="text-2xl font-bold text-pink-200">
                  My Special Message
                </h3>

                <p className="mt-5 text-base leading-9 text-pink-50/80 sm:text-lg">
                
                  <br />
                  <br />
                  
                  <br />
                  <br />
                  <span className="font-bold text-pink-200">
                    I Love You Forever ❤️
                  </span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}