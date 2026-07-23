import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import {
  MonitorSmartphone, // Responsive Design
  Bot,               // Agentic Engineering
} from 'lucide-react'

/* Official Simple Icons SVG paths (brand logos) */
const BrandIcon = ({ path, color = 'currentColor', size = 28, viewBox = '0 0 24 24' }) => (
  <svg
    width={size}
    height={size}
    viewBox={viewBox}
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d={path} />
  </svg>
)

/* HTML5 official icon */
const Html5Icon = () => (
  <BrandIcon
    color="#E34F26"
    viewBox="0 0 384 512"
    path="M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z"
  />
)

/* CSS3 official icon */
const Css3Icon = () => (
  <BrandIcon
    color="#1572B6"
    viewBox="0 0 384 512"
    path="M0 32l34.9 395.8 192 52.8 161.9-52.8L384 32H0zm313.1 80l-4.8 47.3L193 208.3l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7l-7.2-47.3h243.6z"
  />
)

/* JavaScript icon - yellow badge with black "JS" letters, matches the real logo */
const JsIcon = () => (
  <svg width="32" height="32" viewBox="0 0 630 630" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    {/* Yellow background */}
    <rect width="630" height="630" fill="#F7DF1E" rx="60" />
    {/* Black JS lettering */}
    <path
      fill="#000"
      d="M394.44 539.75c10.79 18.11 24.86 31.42 49.72 31.42 20.87 0 34.22-10.43 34.22-24.86 0-17.28-13.7-23.41-36.73-33.48l-12.6-5.41c-36.37-15.49-60.55-34.94-60.55-76.01 0-37.84 28.82-66.68 73.9-66.68 32.1 0 55.14 11.17 71.74 40.45l-39.27 25.22c-8.65-15.49-17.99-21.57-32.47-21.57-14.76 0-24.15 9.39-24.15 21.57 0 15.11 9.39 21.24 31.07 30.63l12.6 5.41c42.83 18.35 67.01 37.12 67.01 79.21 0 45.42-35.66 70.28-83.52 70.28-46.81 0-77.06-22.33-91.84-51.59zm-194.39 4.32c7.93 14.04 15.13 25.89 32.47 25.89 16.57 0 27-6.48 27-31.7V398.5h48.45v141.11c0 52.26-30.64 76.01-75.35 76.01-40.39 0-63.77-20.93-75.68-46.08z"
    />
  </svg>
)

/* React official icon - darker cyan so it reads clearly on white */
const ReactIcon = () => (
  <BrandIcon
    size={36}
    color="#00B4D8"
    viewBox="0 0 841.9 595.3"
    path="M666.3 296.5c0-32.5-40.7-63.3-103.1-82.4 14.4-63.6 8-114.2-20.2-130.4-6.5-3.8-14.1-5.6-22.4-5.6v22.3c4.6 0 8.3.9 11.4 2.6 13.6 7.8 19.5 37.5 14.9 75.7-1.1 9.4-2.9 19.3-5.1 29.4-19.6-4.8-41-8.5-63.5-10.9-13.5-18.5-27.5-35.3-41.6-50 32.6-30.3 63.2-46.9 84-46.9V79.8c-27.5 0-63.5 19.6-99.9 53.6-36.4-33.8-72.4-53.2-99.9-53.2v22.3c20.7 0 51.4 16.5 84 46.6-14 14.7-28 31.4-41.3 49.9-22.6 2.4-44 6.1-63.6 11-2.3-10-4-19.7-5.2-29-4.7-38.2 1.1-67.9 14.6-75.8 3-1.8 6.9-2.6 11.5-2.6V79.8c-8.4 0-16 1.8-22.6 5.6-28.1 16.2-34.4 66.7-19.9 130.1-62.2 19.2-102.7 49.9-102.7 82.3 0 32.5 40.7 63.3 103.1 82.4-14.4 63.6-8 114.2 20.2 130.4 6.5 3.8 14.1 5.6 22.5 5.6 27.5 0 63.5-19.6 99.9-53.6 36.4 33.8 72.4 53.2 99.9 53.2 8.4 0 16-1.8 22.6-5.6 28.1-16.2 34.4-66.7 19.9-130.1 62-19.1 102.5-49.9 102.5-82.3zm-130.2-66.7c-3.7 12.9-8.3 26.2-13.5 39.5-4.1-8-8.4-16-13.1-24-4.6-8-9.5-15.8-14.4-23.4 14.2 2.1 27.9 4.7 41 7.9zm-45.8 106.5c-7.8 13.5-15.8 26.3-24.1 38.2-14.9 1.3-30 2-45.2 2-15.1 0-30.2-.7-45-1.9-8.3-11.9-16.4-24.6-24.2-38-7.6-13.1-14.5-26.4-20.8-39.8 6.2-13.4 13.2-26.8 20.7-39.9 7.8-13.5 15.8-26.3 24.1-38.2 14.9-1.3 30-2 45.2-2 15.1 0 30.2.7 45 1.9 8.3 11.9 16.4 24.6 24.2 38 7.6 13.1 14.5 26.4 20.8 39.8-6.3 13.4-13.2 26.8-20.7 39.9zm32.3-13c5.4 13.4 10 26.8 13.8 39.8-13.1 3.2-26.9 5.9-41.2 8 4.9-7.7 9.8-15.6 14.4-23.7 4.6-8 8.9-16.1 13-24.1zM421.2 430c-9.3-9.6-18.6-20.3-27.8-32 9 .4 18.2.7 27.5.7 9.4 0 18.7-.2 27.8-.7-9 11.7-18.3 22.4-27.5 32zm-74.4-58.9c-14.2-2.1-27.9-4.7-41-7.9 3.7-12.9 8.3-26.2 13.5-39.5 4.1 8 8.4 16 13.1 24 4.7 8 9.5 15.8 14.4 23.4zM420.7 163c9.3 9.6 18.6 20.3 27.8 32-9-.4-18.2-.7-27.5-.7-9.4 0-18.7.2-27.8.7 9-11.7 18.3-22.4 27.5-32zm-74 58.9c-4.9 7.7-9.8 15.6-14.4 23.7-4.6 8-8.9 16.1-13 24.1-5.4-13.4-10-26.8-13.8-39.8 13.1-3.1 26.9-5.8 41.2-7.9zm-90.5 125.2c-35.4-15.1-58.3-34.9-58.3-50.6 0-15.7 22.9-35.6 58.3-50.6 8.6-3.7 18-7 27.7-10.1 5.7 19.6 13.2 40 22.5 60.9-9.2 20.8-16.6 41.1-22.2 60.6-9.9-3.1-19.3-6.5-28-10.2zM310 490c-13.6-7.8-19.5-37.5-14.9-75.7 1.1-9.4 2.9-19.3 5.1-29.4 19.6 4.8 41 8.5 63.5 10.9 13.5 18.5 27.5 35.3 41.6 50-32.6 30.3-63.2 46.9-84 46.9-4.5-.1-8.3-1-11.3-2.7zm237.2-76.2c4.7 38.2-1.1 67.9-14.6 75.8-3 1.8-6.9 2.6-11.5 2.6-20.7 0-51.4-16.5-84-46.6 14-14.7 28-31.4 41.3-49.9 22.6-2.4 44-6.1 63.6-11 2.3 10.1 4.1 19.8 5.2 29.1zm38.5-66.7c-8.6 3.7-18 7-27.7 10.1-5.7-19.6-13.2-40-22.5-60.9 9.2-20.8 16.6-41.1 22.2-60.6 9.9 3.1 19.3 6.5 28.1 10.2 35.4 15.1 58.3 34.9 58.3 50.6-.1 15.7-23 35.6-58.4 50.6z"
  />
)

/* Tailwind CSS official icon - proper square viewBox */
const TailwindIcon = () => (
  <svg width="36" height="36" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path
      d="M16 6.4C11.2 6.4 8.267 8.8 7.2 13.6c1.6-2.133 3.467-2.933 5.6-2.4 1.218.304 2.088 1.187 3.049 2.162C17.363 14.88 19.2 16.8 23.2 16.8c4.8 0 7.733-2.4 8.8-7.2-1.6 2.133-3.467 2.933-5.6 2.4-1.218-.304-2.088-1.187-3.049-2.162C21.837 8.32 20 6.4 16 6.4zM7.2 16.8C2.4 16.8-.533 19.2-1.6 24c1.6-2.133 3.467-2.933 5.6-2.4 1.218.304 2.088 1.187 3.049 2.162C8.563 25.28 10.4 27.2 14.4 27.2c4.8 0 7.733-2.4 8.8-7.2-1.6 2.133-3.467 2.933-5.6 2.4-1.218-.304-2.088-1.187-3.049-2.162C13.037 18.72 11.2 16.8 7.2 16.8z"
      fill="#06B6D4"
    />
  </svg>
)

/* Git official icon */
const GitIcon = () => (
  <BrandIcon
    color="#F05032"
    viewBox="0 0 97 97"
    path="M92.71 44.408L52.591 4.291c-2.31-2.311-6.057-2.311-8.369 0l-8.33 8.332L46.459 23.19c2.456-.83 5.272-.273 7.229 1.685 1.969 1.97 2.521 4.81 1.67 7.275l10.186 10.185c2.465-.85 5.307-.3 7.275 1.671 2.75 2.75 2.75 7.206 0 9.958-2.752 2.751-7.208 2.751-9.961 0-2.068-2.07-2.58-5.1-1.531-7.658l-9.5-9.499v24.997c.67.332 1.303.774 1.861 1.332 2.75 2.75 2.75 7.206 0 9.959-2.75 2.749-7.209 2.749-9.957 0-2.75-2.753-2.75-7.209 0-9.959.68-.679 1.467-1.193 2.307-1.537V36.643c-.84-.344-1.625-.853-2.307-1.537-2.083-2.082-2.584-5.126-1.516-7.689L22.026 16.851 4.288 34.591c-2.311 2.313-2.311 6.06 0 8.372l40.121 40.118c2.31 2.311 6.056 2.311 8.369 0L92.71 52.779c2.311-2.311 2.311-6.06 0-8.371z"
  />
)

/* GitHub official icon */
const GitHubIcon = () => (
  <BrandIcon
    color="#181717"
    viewBox="0 0 98 96"
    path="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
  />
)

/* Figma official icon */
const FigmaIcon = () => (
  <svg width="28" height="28" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 28.5C19 25.948 20.054 23.5 21.919 21.697C23.784 19.895 26.319 18.88 29 18.88C31.681 18.88 34.216 19.895 36.081 21.697C37.946 23.5 39 25.948 39 28.5C39 31.052 37.946 33.5 36.081 35.303C34.216 37.105 31.681 38.12 29 38.12C26.319 38.12 23.784 37.105 21.919 35.303C20.054 33.5 19 31.052 19 28.5Z" fill="#1ABCFE"/>
    <path d="M-1 47.24C-1 44.688 0.054 42.24 1.919 40.437C3.784 38.635 6.319 37.62 9 37.62H19V47.24C19 49.792 17.946 52.24 16.081 54.043C14.216 55.845 11.681 56.86 9 56.86C6.319 56.86 3.784 55.845 1.919 54.043C0.054 52.24 -1 49.792 -1 47.24Z" fill="#0ACF83"/>
    <path d="M19 0.14V18.88H29C31.681 18.88 34.216 17.865 36.081 16.063C37.946 14.26 39 11.812 39 9.26C39 6.708 37.946 4.26 36.081 2.457C34.216 0.655 31.681 -0.36 29 -0.36L19 0.14Z" fill="#FF7262"/>
    <path d="M-1 9.26C-1 11.812 0.054 14.26 1.919 16.063C3.784 17.865 6.319 18.88 9 18.88H19V0.14L9 -0.36C6.319 -0.36 3.784 0.655 1.919 2.457C0.054 4.26 -1 6.708 -1 9.26Z" fill="#F24E1E"/>
    <path d="M-1 28.5C-1 31.052 0.054 33.5 1.919 35.303C3.784 37.105 6.319 38.12 9 38.12H19V18.88H9C6.319 18.88 3.784 19.895 1.919 21.697C0.054 23.5 -1 25.948 -1 28.5Z" fill="#A259FF"/>
  </svg>
)

const skills = [
  {
    title: 'HTML & CSS',
    description: 'Semantic markup and styling with layouts, animations, and visual design from scratch.',
    icon: <><Html5Icon /><span className="mx-1" /><Css3Icon /></>,
  },
  {
    title: 'JavaScript',
    description: 'Interactivity, DOM manipulation, API calls, and dynamic user experiences.',
    icon: <JsIcon />,
  },
  {
    title: 'React',
    description: 'Component-based UIs with efficient state management and fast rendering.',
    icon: <ReactIcon />,
  },
  {
    title: 'Tailwind CSS',
    description: 'Utility-first styling for consistent, responsive designs built directly in markup.',
    icon: <TailwindIcon />,
  },
  {
    title: 'Responsive Design',
    description: 'Layouts that look great on every screen including mobile, tablet, and desktop.',
    icon: <MonitorSmartphone size={28} className="text-violet-500" />,
  },
  {
    title: 'Git & GitHub',
    description: 'Version control, branching, and collaboration on open-source and team projects.',
    icon: <><GitIcon /><span className="mx-1" /><GitHubIcon /></>,
  },
  {
    title: 'Agentic Engineering',
    description: 'Building and shipping software alongside AI agents to automate and accelerate development.',
    icon: <Bot size={28} className="text-teal-500" />,
  },
  {
    title: 'Figma',
    description: 'Wireframing, prototyping, and translating UI designs into clean, pixel-perfect code.',
    icon: <FigmaIcon />,
  },
]

// Individual skill card with scroll reveal + spin-on-hover
function SkillCard({ title, description, icon, index, delay }) {
  const [spinKey, setSpinKey] = useState(0)
  const { ref, animClass } = useScrollReveal(index, delay)

  return (
    <div
      ref={ref}
      className={`bg-white p-5 rounded-2xl shadow hover:shadow-md transition-shadow ${animClass}`}
      onMouseEnter={() => setSpinKey(k => k + 1)}
    >
      <div className="flex items-center gap-1 h-9 mb-3">
        <span
          key={spinKey}
          className="icon-spin inline-flex items-center gap-1"
          style={{ animationDelay: spinKey === 0 ? `${delay}ms` : '0ms' }}
        >
          {icon}
        </span>
      </div>
      <h3 className="font-semibold text-base mb-1 text-zinc-900">{title}</h3>
      <p className="text-zinc-500 text-xs leading-relaxed">{description}</p>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-zinc-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-semibold text-center mb-4">Skills &amp; Expertise</h2>
        <p className="text-center text-zinc-500 mb-12">Frontend technologies and tools I work with every day.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {skills.map(({ title, description, icon }, i) => (
            <SkillCard
              key={title}
              title={title}
              description={description}
              icon={icon}
              index={i}
              delay={i * 80}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
