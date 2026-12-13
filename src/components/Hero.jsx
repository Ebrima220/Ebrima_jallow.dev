import { motion } from 'motion/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const description =
  'I take rough ideas and turn them into software people can open, understand, and keep using. I stay with an idea through testing until it is clear and reliable. I try new AI tools and look for practical ways to use them. Every project is a chance to get sharper.'

const ease = [0.22, 1, 0.36, 1]

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease } },
}

export default function Hero() {
  return (
    <section className="relative bg-white pt-28 pb-20 overflow-hidden dark:bg-zinc-950">
      {/* Top-left gradient blob */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-gradient-to-br from-teal-200 via-teal-100 to-transparent rounded-full opacity-50 blur-3xl pointer-events-none dark:from-teal-900 dark:via-teal-950 dark:opacity-40"></div>

      <div className="relative max-w-6xl mx-auto px-4">

        {/* Mobile layout */}
        <motion.div
          className="flex flex-col items-center text-center md:hidden w-full max-w-sm mx-auto"
          variants={group}
          initial="hidden"
          animate="show"
        >
          <div className="relative w-48 h-48 mb-8 mt-4">
            <div
              className="absolute -inset-4 bg-gradient-to-br from-teal-400 to-teal-100 blob-shake"
              style={{ borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }}
            ></div>
            <img
              src="/images/profile-image.jpeg"
              alt="Ebrima Jallow"
              className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full object-cover object-top shadow-lg profile-pop blob-shake"
            />
          </div>
          <motion.div variants={item} className="mb-2">
            <Badge variant="outline" className="h-auto border-teal-200 bg-teal-50 px-3 py-1 text-teal-700 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-300">
              Software Developer
            </Badge>
          </motion.div>
          <motion.h1 variants={item} className="text-3xl font-semibold leading-tight text-zinc-900 mb-4 dark:text-zinc-50">
            Hi, I'm <span className="text-teal-600 dark:text-teal-400">Ebrima Jallow</span>
          </motion.h1>
          <motion.p variants={item} className="text-base leading-relaxed text-zinc-600 max-w-sm mb-8 dark:text-zinc-300">
            {description}
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap justify-center gap-3">
            <Button asChild className="h-auto rounded-3xl px-6 py-3">
              <a href="#projects">View Project</a>
            </Button>
            <Button asChild variant="outline" className="h-auto rounded-3xl px-6 py-3">
              <a href="#contact">Contact Me</a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Desktop layout */}
        <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={group} initial="hidden" animate="show">
            <motion.div variants={item} className="mb-3">
              <Badge variant="outline" className="h-auto border-teal-200 bg-teal-50 px-3 py-1 text-teal-700 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-300">
                Software Developer
              </Badge>
            </motion.div>
            <motion.h1 variants={item} className="text-6xl md:text-7xl font-semibold leading-tight text-zinc-900 dark:text-zinc-50">
              Hi, I'm <span className="text-teal-600 dark:text-teal-400">Ebrima Jallow</span>
            </motion.h1>
            <motion.p variants={item} className="mt-6 text-xl leading-relaxed text-zinc-600 max-w-lg dark:text-zinc-300">
              {description}
            </motion.p>
            <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-auto rounded-3xl px-8 py-4">
                <a href="#projects">View Project</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-auto rounded-3xl px-8 py-4">
                <a href="#contact">Contact Me</a>
              </Button>
            </motion.div>
          </motion.div>
          <div className="flex justify-center">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div
                className="absolute -inset-6 bg-gradient-to-br from-teal-400 to-teal-100 blob-shake"
                style={{ borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%' }}
              ></div>
              <img
                src="/images/profile-image.jpeg"
                alt="Ebrima Jallow"
                className="absolute inset-3 w-[calc(100%-1.5rem)] h-[calc(100%-1.5rem)] rounded-full object-cover object-top shadow-lg profile-pop blob-shake"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
