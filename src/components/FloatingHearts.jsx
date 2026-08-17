import { motion } from "framer-motion";

const hearts = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${Math.random() * 100}%`,
  size: 12 + Math.random() * 22,
  duration: 7 + Math.random() * 8,
  delay: Math.random() * 6,
}));

export default function FloatingHearts() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300/30"
          style={{
            left: heart.left,
            bottom: "-50px",
            fontSize: heart.size,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, 40, -30, 20, 0],
            rotate: [0, 20, -20, 10, 0],
            opacity: [0, 0.7, 0.8, 0.4, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
}