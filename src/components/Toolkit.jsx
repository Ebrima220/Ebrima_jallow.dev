/* eslint-disable react/display-name */
import { useScrollReveal } from '../hooks/useScrollReveal'

// HTML5
const Html5 = () => (
  <svg width="24" height="24" viewBox="0 0 384 512" fill="#E34F26" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 32l34.9 395.8L191.5 480l157.6-52.2L384 32H0zm308.2 127.9H124.4l4.1 49.4h175.6l-13.6 148.4-97.9 27v.3h-1.1l-98.7-27.3-6-75.8h47.7L138 320l53.5 14.5 53.7-14.5 6-62.2H84.3L71.5 112.2h241.1l-4.4 47.7z"/>
  </svg>
)

// CSS3
const Css3 = () => (
  <svg width="24" height="24" viewBox="0 0 384 512" fill="#1572B6" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M0 32l34.9 395.8 192 52.8 161.9-52.8L384 32H0zm313.1 80l-4.8 47.3L193 208.3l-.3.1h111.5l-12.8 146.6-98.2 28.7-98.8-29.2-6.4-73.9h48.9l3.2 38.3 52.6 13.3 54.7-15.4 3.7-61.6-166.3-.5v-.1l-.2.1-3.6-46.3L193.1 162l6.5-2.7H76.7l-7.2-47.3h243.6z"/>
  </svg>
)

// JavaScript
const Js = () => (
  <svg width="26" height="26" viewBox="0 0 630 630" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="630" height="630" fill="#F7DF1E" rx="60"/>
    <path fill="#000" d="M394.44 539.75c10.79 18.11 24.86 31.42 49.72 31.42 20.87 0 34.22-10.43 34.22-24.86 0-17.28-13.7-23.41-36.73-33.48l-12.6-5.41c-36.37-15.49-60.55-34.94-60.55-76.01 0-37.84 28.82-66.68 73.9-66.68 32.1 0 55.14 11.17 71.74 40.45l-39.27 25.22c-8.65-15.49-17.99-21.57-32.47-21.57-14.76 0-24.15 9.39-24.15 21.57 0 15.11 9.39 21.24 31.07 30.63l12.6 5.41c42.83 18.35 67.01 37.12 67.01 79.21 0 45.42-35.66 70.28-83.52 70.28-46.81 0-77.06-22.33-91.84-51.59zm-194.39 4.32c7.93 14.04 15.13 25.89 32.47 25.89 16.57 0 27-6.48 27-31.7V398.5h48.45v141.11c0 52.26-30.64 76.01-75.35 76.01-40.39 0-63.77-20.93-75.68-46.08z"/>
  </svg>
)

// TypeScript
const Ts = () => (
  <svg width="26" height="26" viewBox="0 0 630 630" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect width="630" height="630" fill="#3178C6" rx="60"/>
    <path fill="#fff" d="M354.75 316.5H441v-45H218v45h86.25V540h50.5V316.5zM477.42 504.51c8.86 4.63 19.31 8.07 30.66 10.32 11.35 2.25 23.14 3.38 35.37 3.38 11.88 0 23.18-1.22 33.92-3.66 10.73-2.44 20.13-6.35 28.19-11.72 8.06-5.37 14.43-12.35 19.1-20.93 4.67-8.58 7.01-18.96 7.01-31.13 0-8.95-1.35-16.84-4.04-23.67-2.69-6.83-6.59-12.95-11.69-18.37-5.1-5.42-11.27-10.31-18.52-14.67-7.24-4.36-15.43-8.49-24.57-12.38-6.69-2.81-12.69-5.56-18.01-8.24-5.32-2.68-9.85-5.43-13.59-8.24-3.74-2.81-6.63-5.77-8.67-8.87-2.04-3.1-3.06-6.6-3.06-10.5 0-3.52.96-6.7 2.87-9.53 1.91-2.84 4.56-5.28 7.94-7.32 3.38-2.04 7.42-3.62 12.12-4.74 4.7-1.12 9.78-1.68 15.24-1.68 4.05 0 8.27.3 12.66.9 4.39.6 8.77 1.53 13.15 2.8 4.38 1.27 8.6 2.87 12.66 4.8 4.06 1.93 7.75 4.19 11.07 6.76V312.3c-6.83-2.63-14.24-4.59-22.24-5.88-8-1.29-16.76-1.93-26.28-1.93-11.73 0-22.85 1.3-33.35 3.9-10.5 2.6-19.77 6.63-27.8 12.1-8.04 5.46-14.41 12.37-19.12 20.72-4.71 8.35-7.06 18.28-7.06 29.79 0 14.78 4.25 27.27 12.75 37.46 8.5 10.19 21.56 18.88 39.18 26.06 6.97 2.82 13.46 5.62 19.47 8.42 6.01 2.8 11.23 5.74 15.66 8.83 4.43 3.09 7.93 6.44 10.5 10.06 2.57 3.62 3.85 7.75 3.85 12.38 0 3.37-.87 6.55-2.62 9.53-1.75 2.98-4.32 5.6-7.7 7.87-3.38 2.27-7.54 4.04-12.47 5.32-4.93 1.28-10.58 1.93-16.95 1.93-11.03 0-21.92-1.92-32.66-5.76-10.74-3.84-20.66-9.69-29.76-17.54v47.92z"/>
  </svg>
)

// React
const ReactLogo = () => (
  <svg width="30" height="30" viewBox="0 0 841.9 595.3" fill="#00B4D8" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M666.3 296.5c0-32.5-40.7-63.3-103.1-82.4 14.4-63.6 8-114.2-20.2-130.4-6.5-3.8-14.1-5.6-22.4-5.6v22.3c4.6 0 8.3.9 11.4 2.6 13.6 7.8 19.5 37.5 14.9 75.7-1.1 9.4-2.9 19.3-5.1 29.4-19.6-4.8-41-8.5-63.5-10.9-13.5-18.5-27.5-35.3-41.6-50 32.6-30.3 63.2-46.9 84-46.9V79.8c-27.5 0-63.5 19.6-99.9 53.6-36.4-33.8-72.4-53.2-99.9-53.2v22.3c20.7 0 51.4 16.5 84 46.6-14 14.7-28 31.4-41.3 49.9-22.6 2.4-44 6.1-63.6 11-2.3-10-4-19.7-5.2-29-4.7-38.2 1.1-67.9 14.6-75.8 3-1.8 6.9-2.6 11.5-2.6V79.8c-8.4 0-16 1.8-22.6 5.6-28.1 16.2-34.4 66.7-19.9 130.1-62.2 19.2-102.7 49.9-102.7 82.3 0 32.5 40.7 63.3 103.1 82.4-14.4 63.6-8 114.2 20.2 130.4 6.5 3.8 14.1 5.6 22.5 5.6 27.5 0 63.5-19.6 99.9-53.6 36.4 33.8 72.4 53.2 99.9 53.2 8.4 0 16-1.8 22.6-5.6 28.1-16.2 34.4-66.7 19.9-130.1 62-19.1 102.5-49.9 102.5-82.3zm-130.2-66.7c-3.7 12.9-8.3 26.2-13.5 39.5-4.1-8-8.4-16-13.1-24-4.6-8-9.5-15.8-14.4-23.4 14.2 2.1 27.9 4.7 41 7.9zm-45.8 106.5c-7.8 13.5-15.8 26.3-24.1 38.2-14.9 1.3-30 2-45.2 2-15.1 0-30.2-.7-45-1.9-8.3-11.9-16.4-24.6-24.2-38-7.6-13.1-14.5-26.4-20.8-39.8 6.2-13.4 13.2-26.8 20.7-39.9 7.8-13.5 15.8-26.3 24.1-38.2 14.9-1.3 30-2 45.2-2 15.1 0 30.2.7 45 1.9 8.3 11.9 16.4 24.6 24.2 38 7.6 13.1 14.5 26.4 20.8 39.8-6.3 13.4-13.2 26.8-20.7 39.9zm32.3-13c5.4 13.4 10 26.8 13.8 39.8-13.1 3.2-26.9 5.9-41.2 8 4.9-7.7 9.8-15.6 14.4-23.7 4.6-8 8.9-16.1 13-24.1zM421.2 430c-9.3-9.6-18.6-20.3-27.8-32 9 .4 18.2.7 27.5.7 9.4 0 18.7-.2 27.8-.7-9 11.7-18.3 22.4-27.5 32zm-74.4-58.9c-14.2-2.1-27.9-4.7-41-7.9 3.7-12.9 8.3-26.2 13.5-39.5 4.1 8 8.4 16 13.1 24 4.7 8 9.5 15.8 14.4 23.4zM420.7 163c9.3 9.6 18.6 20.3 27.8 32-9-.4-18.2-.7-27.5-.7-9.4 0-18.7.2-27.8.7 9-11.7 18.3-22.4 27.5-32zm-74 58.9c-4.9 7.7-9.8 15.6-14.4 23.7-4.6 8-8.9 16.1-13 24.1-5.4-13.4-10-26.8-13.8-39.8 13.1-3.1 26.9-5.8 41.2-7.9zm-90.5 125.2c-35.4-15.1-58.3-34.9-58.3-50.6 0-15.7 22.9-35.6 58.3-50.6 8.6-3.7 18-7 27.7-10.1 5.7 19.6 13.2 40 22.5 60.9-9.2 20.8-16.6 41.1-22.2 60.6-9.9-3.1-19.3-6.5-28-10.2zM310 490c-13.6-7.8-19.5-37.5-14.9-75.7 1.1-9.4 2.9-19.3 5.1-29.4 19.6 4.8 41 8.5 63.5 10.9 13.5 18.5 27.5 35.3 41.6 50-32.6 30.3-63.2 46.9-84 46.9-4.5-.1-8.3-1-11.3-2.7zm237.2-76.2c4.7 38.2-1.1 67.9-14.6 75.8-3 1.8-6.9 2.6-11.5 2.6-20.7 0-51.4-16.5-84-46.6 14-14.7 28-31.4 41.3-49.9 22.6-2.4 44-6.1 63.6-11 2.3 10.1 4.1 19.8 5.2 29.1zm38.5-66.7c-8.6 3.7-18 7-27.7 10.1-5.7-19.6-13.2-40-22.5-60.9 9.2-20.8 16.6-41.1 22.2-60.6 9.9 3.1 19.3 6.5 28.1 10.2 35.4 15.1 58.3 34.9 58.3 50.6-.1 15.7-23 35.6-58.4 50.6z"/>
  </svg>
)

// Next.js
const NextJs = () => (
  <svg width="26" height="26" viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="64" cy="64" r="64" fill="#000"/>
    <path fill="#fff" d="M106.317 112.014 49.167 38H38v51.997h8.5V48.949l52.518 68.887a64.38 64.38 0 0 0 7.299-5.822z"/>
    <path fill="url(#nextjs-grad)" d="M81.667 38h8.333v52h-8.333z"/>
    <defs>
      <linearGradient id="nextjs-grad" x1="85.833" y1="38" x2="85.833" y2="90" gradientUnits="userSpaceOnUse">
        <stop stopColor="#fff"/>
        <stop offset="1" stopColor="#fff" stopOpacity="0"/>
      </linearGradient>
    </defs>
  </svg>
)

// Tailwind CSS
const Tailwind = () => (
  <svg width="30" height="30" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill="#06B6D4" d="M16 6.4C11.2 6.4 8.267 8.8 7.2 13.6c1.6-2.133 3.467-2.933 5.6-2.4 1.218.304 2.088 1.187 3.049 2.162C17.363 14.88 19.2 16.8 23.2 16.8c4.8 0 7.733-2.4 8.8-7.2-1.6 2.133-3.467 2.933-5.6 2.4-1.218-.304-2.088-1.187-3.049-2.162C21.837 8.32 20 6.4 16 6.4zM7.2 16.8C2.4 16.8-.533 19.2-1.6 24c1.6-2.133 3.467-2.933 5.6-2.4 1.218.304 2.088 1.187 3.049 2.162C8.563 25.28 10.4 27.2 14.4 27.2c4.8 0 7.733-2.4 8.8-7.2-1.6 2.133-3.467 2.933-5.6 2.4-1.218-.304-2.088-1.187-3.049-2.162C13.037 18.72 11.2 16.8 7.2 16.8z"/>
  </svg>
)

// Vite
const Vite = () => (
  <svg width="26" height="26" viewBox="0 0 410 404" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path fill="url(#vite-a)" d="M399.641 59.525L215.643 388.795c-3.988 7.01-14.4 7.01-18.388 0L13.258 59.525c-4.17-7.328.864-16.4 9.282-16.4h368.818c8.418 0 13.452 9.072 9.283 16.4z"/>
    <path fill="url(#vite-b)" d="M292.965 1.5L156.801 28.69l-3.906 104.423 55.15-13.338 28.17 49.95L292.965 1.5z"/>
    <defs>
      <linearGradient id="vite-a" x1="6" y1="32.5" x2="235" y2="344" gradientUnits="userSpaceOnUse">
        <stop stopColor="#41D1FF"/><stop offset="1" stopColor="#BD34FE"/>
      </linearGradient>
      <linearGradient id="vite-b" x1="194.651" y1="8.818" x2="236.076" y2="292.989" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FF3CAC"/><stop offset=".5" stopColor="#784BA0"/><stop offset="1" stopColor="#2B86C5"/>
      </linearGradient>
    </defs>
  </svg>
)

// Git
const Git = () => (
  <svg width="26" height="26" viewBox="0 0 97 97" fill="#F05032" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M92.71 44.408L52.591 4.291c-2.31-2.311-6.057-2.311-8.369 0l-8.33 8.332L46.459 23.19c2.456-.83 5.272-.273 7.229 1.685 1.969 1.97 2.521 4.81 1.67 7.275l10.186 10.185c2.465-.85 5.307-.3 7.275 1.671 2.75 2.75 2.75 7.206 0 9.958-2.752 2.751-7.208 2.751-9.961 0-2.068-2.07-2.58-5.1-1.531-7.658l-9.5-9.499v24.997c.67.332 1.303.774 1.861 1.332 2.75 2.75 2.75 7.206 0 9.959-2.75 2.749-7.209 2.749-9.957 0-2.75-2.753-2.75-7.209 0-9.959.68-.679 1.467-1.193 2.307-1.537V36.643c-.84-.344-1.625-.853-2.307-1.537-2.083-2.082-2.584-5.126-1.516-7.689L22.026 16.851 4.288 34.591c-2.311 2.313-2.311 6.06 0 8.372l40.121 40.118c2.31 2.311 6.056 2.311 8.369 0L92.71 52.779c2.311-2.311 2.311-6.06 0-8.371z"/>
  </svg>
)

// GitHub
const GitHub = () => (
  <svg width="26" height="26" viewBox="0 0 98 96" fill="#181717" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
  </svg>
)

// Figma
const Figma = () => (
  <svg width="20" height="30" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE"/>
    <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" fill="#0ACF83"/>
    <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19V0z" fill="#FF7262"/>
    <path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" fill="#F24E1E"/>
    <path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" fill="#A259FF"/>
  </svg>
)

// VS Code
const VSCode = () => (
  <svg width="26" height="26" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <mask id="vsc-m">
      <path fill="#fff" d="M70.9 2.9 38.8 32.2 16.1 15.3 6.2 19.8v60.5l9.9 4.4 22.7-16.9 32.1 29.3 17.8-8V11L70.9 2.9zM27.5 64.2V35.8L49.1 50 27.5 64.2z"/>
    </mask>
    <path d="M88.7 11 70.9 2.9 38.8 32.2 16.1 15.3 6.2 19.8v60.5l9.9 4.4 22.7-16.9 32.1 29.3 17.8-8V11z" fill="#007ACC" mask="url(#vsc-m)"/>
  </svg>
)

// Databases
const Databases = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="12" cy="6" rx="7.5" ry="2.75" stroke="#336791" strokeWidth="1.8" />
    <path d="M4.5 6v6c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75V6" stroke="#336791" strokeWidth="1.8" />
    <path d="M4.5 12v6c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75v-6" stroke="#336791" strokeWidth="1.8" />
  </svg>
)

// Icon map (keyed by tool name)
const ICONS = {
  'HTML':         <Html5 />,
  'CSS':          <Css3 />,
  'JavaScript':   <Js />,
  'TypeScript':   <Ts />,
  'React':        <ReactLogo />,
  'Next.js':      <NextJs />,
  'Tailwind CSS': <Tailwind />,
  'Vite':         <Vite />,
  'Databases':    <Databases />,
  'Git':          <Git />,
  'GitHub':       <GitHub />,
  'Figma':        <Figma />,
  'VS Code':      <VSCode />,
}

const tools = [
  { name: 'HTML',         description: 'Structures web content with semantic elements.',               href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  { name: 'CSS',          description: 'Controls visual layout, styling, and animations.',            href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  { name: 'JavaScript',   description: 'The programming language that powers web interactivity.',     href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'TypeScript',   description: 'Typed JavaScript for safer, more scalable codebases.',        href: 'https://www.typescriptlang.org/docs' },
  { name: 'React',        description: 'Component-based UI library for fast, reusable interfaces.',   href: 'https://react.dev' },
  { name: 'Next.js',      description: 'React framework with SSR, routing, and full-stack support.',  href: 'https://nextjs.org/learn' },
  { name: 'Tailwind CSS', description: 'Utility-first CSS for rapid, consistent UI building.',        href: 'https://tailwindcss.com/docs' },
  { name: 'Vite',         description: 'Lightning-fast build tool and local dev server.',             href: 'https://vitejs.dev/guide' },
  { name: 'Databases',    description: 'Stores, queries, and organizes the data an application needs to remember.', href: 'https://www.postgresql.org/docs/' },
  { name: 'Git',          description: 'Version control for tracking and managing code changes.',     href: 'https://git-scm.com/doc' },
  { name: 'GitHub',       description: 'Hosts repos and enables team collaboration and open source.', href: 'https://docs.github.com/en/get-started' },
  { name: 'Figma',        description: 'Design and prototype UIs before writing any code.',           href: 'https://www.figma.com/resources/learn-design' },
  { name: 'VS Code',      description: 'My go-to editor that is fast, extensible, and developer-friendly.', href: 'https://code.visualstudio.com/docs' },
]

// Individual toolkit card with scroll reveal animation
function ToolCard({ name, description, href, index }) {
  const { ref, animClass } = useScrollReveal(index, index * 60)

  return (
    <a
      ref={ref}
      key={name}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`bg-white p-4 rounded-xl shadow text-left hover:shadow-md transition-all group dark:bg-zinc-800 ${animClass}`}
    >
      <div className="flex items-center justify-center w-10 h-10 mb-3 rounded-lg bg-zinc-50 border border-zinc-100 dark:border-zinc-300 dark:bg-zinc-100">
        {ICONS[name]}
      </div>
      <h3 className="font-semibold text-xs text-zinc-900 mb-1 group-hover:text-teal-600 dark:text-zinc-50 dark:group-hover:text-teal-400">{name}</h3>
      <p className="text-zinc-400 text-xs leading-relaxed dark:text-zinc-400">{description}</p>
    </a>
  )
}

export default function Toolkit() {
  return (
    <section id="tech" className="scroll-mt-20 py-20 bg-zinc-100 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Developer Toolkit</h2>
        <p className="text-zinc-500 mb-12 dark:text-zinc-400">The tools and technologies in my stack. Click any to start learning.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map(({ name, description, href }, i) => (
            <ToolCard
              key={name}
              name={name}
              description={description}
              href={href}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
