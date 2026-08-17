import FloatingHearts from "./components/FloatingHearts";
import Hero from "./components/Hero";
import MemoryGallery from "./components/MemoryGallery";
import LoveMessage from "./components/LoveMessage";
import Surprise from "./components/Surprise";

function App() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-romantic">

      <FloatingHearts />

      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[10%] top-[15%] h-40 w-40 rounded-full bg-pink-500/10 blur-3xl" />

        <div className="absolute right-[10%] top-[40%] h-56 w-56 rounded-full bg-rose-500/10 blur-3xl" />

        <div className="absolute bottom-[10%] left-[40%] h-52 w-52 rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <Hero />

      <MemoryGallery />

      <LoveMessage />

      <Surprise />

      <footer className="relative z-10 px-5 pb-12 pt-6 text-center">
        <div className="text-2xl">❤️</div>

        <p className="mt-3 text-sm text-pink-200/50">
          Made with all my love, especially for you.
        </p>

        <p className="mt-2 text-xs text-pink-300/30">
          Forever & Always
        </p>
      </footer>

    </main>
  );
}

export default App;