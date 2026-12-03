import { motion } from 'motion/react'

export default function About() {
  return (
    <section id="about" className="py-20 bg-zinc-100 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-semibold mb-6 text-zinc-900 dark:text-zinc-50">About Me</h2>
          <div className="text-lg text-zinc-600 space-y-4 dark:text-zinc-300">
            <p>I build software that feels easy the moment you open it, and stays reliable after you keep using it.</p>
            <p>Give me a rough idea and I will stay with it. Shape it, test it, and keep tightening until it does the job without getting in the way.</p>
            <p>I am still climbing, and I like it that way. Every build is a chance to get sharper and put something useful into someone's hands.</p>
          </div>
        </div>

        <div className="flex justify-center">
          <motion.img
            src="/images/about-image.jpeg"
            alt="Ebrima Jallow"
            className="about-img rounded-3xl shadow-lg w-64 sm:w-80 md:w-96 object-cover aspect-[4/5]"
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>
    </section>
  )
}
