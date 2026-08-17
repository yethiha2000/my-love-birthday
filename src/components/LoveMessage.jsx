import { motion } from "framer-motion";

export default function LoveMessage() {
  return (
    <section className="relative z-10 px-5 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-strong mx-auto max-w-4xl rounded-[2rem] p-7 text-center sm:p-12 lg:p-16"
      >
        <div className="mb-6 text-5xl">💌</div>

        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-pink-300">
          A Message From My Heart
        </p>

        <h2 className="mb-8 text-3xl font-bold sm:text-5xl">
          
        </h2>

        <div className="space-y-6 text-base leading-9 text-pink-50/80 sm:text-lg sm:leading-10">
          <p>
        
          </p>
              
          <p>
          
          </p>

          <p>
            
          </p>

          <p className="text-xl font-semibold text-pink-200 sm:text-2xl">
            <p>
              မေ့ကိုအရမ်းချစ်တယ်
            </p>
            <br></br>
            <p>မွေးနေ့မှစပြီး ပူပင်သောကတွေအားလုံးကင်းဝေးပါစေ</p>
            <br></br>
            <p>
              အနေဝေးတဲ့ အချိန်တွေလည်း မြန်မြန်ကျော်လွန်ပါစေ
              </p>
              <br></br>
              <p>
မောင့်ကိုလည်း ဒီထက်ပိုချစ်နိုင်ပါစေ😘😘😘
            </p>
          </p>

          <p className="text-pink-300">
          </p>
        </div>

        <div className="mt-10 text-3xl tracking-widest">
          ❤️ 💕 ❤️
        </div>
      </motion.div>
    </section>
  );
}