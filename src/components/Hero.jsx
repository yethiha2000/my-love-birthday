import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center px-5 py-20">
      <div className="relative z-10 mx-auto max-w-5xl text-center">

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            duration: 0.8,
            type: "spring",
          }}
          className="mb-8 text-7xl heart-glow sm:text-8xl"
        >
          ❤️
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4 text-sm uppercase tracking-[0.4em] text-pink-200/80"
        >
          To The Most Beautiful Woman In My World
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.9,
          }}
          className="text-glow text-5xl font-bold leading-tight sm:text-7xl lg:text-8xl"
        >
          Happy Birthday
          <br />
          <span className="bg-gradient-to-r from-pink-200 via-rose-300 to-pink-400 bg-clip-text text-transparent">
            My Love
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-pink-100/80 sm:text-xl"
        >
          ❤️
        </motion.p>

        <motion.a
          href="#memories"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass mt-10 inline-flex rounded-full px-8 py-4 font-semibold text-pink-100 transition hover:bg-white/15"
        >
          Our Beautiful Memories ↓
        </motion.a>
      </div>

      <motion.div
        animate={{
          y: [0, -15, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="absolute bottom-10 text-2xl"
      >
        ↓
      </motion.div>
    </section>
  );
}