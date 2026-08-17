import { motion } from "framer-motion";

const memories = [
  {
    image: "/photos/memory-1.jpg",
    title: "Our First Beautiful Moment",
  },
  {
    image: "/photos/memory-2.jpg",
    title: "Together ❤️",
  },
  {
    image: "/photos/memory-3.jpg",
    title: "A Day To Remember",
  },
  {
    image: "/photos/memory-4.jpg",
    title: "Your Beautiful Smile",
  },
  {
    image: "/photos/memory-5.jpg",
    title: "Our Little Adventure",
  },
  {
    image: "/photos/memory-6.jpg",
    title: "Forever With You",
  },
];

export default function MemoryGallery() {
  return (
    <section id="memories" className="relative z-10 px-5 py-24">
      <div className="mx-auto max-w-6xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-pink-300">
            Our Story
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            Beautiful Memories
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-pink-100/60">
          
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {memories.map((memory, index) => (
            <motion.div
              key={memory.image}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                margin: "-80px",
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="glass group relative aspect-[4/5] overflow-hidden rounded-3xl"
            >
              <img
                src={memory.image}
                alt={memory.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="photo-overlay absolute inset-0" />

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                <p className="text-sm font-medium text-white sm:text-base">
                  {memory.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}