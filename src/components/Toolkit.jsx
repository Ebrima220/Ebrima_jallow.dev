const tools = [
  { name: 'HTML', description: 'Structures web content with semantic elements.', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
  { name: 'CSS', description: 'Controls visual layout, styling, and animations.', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS' },
  { name: 'JavaScript', description: 'The programming language that powers web interactivity.', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
  { name: 'TypeScript', description: 'Typed JavaScript for safer, more scalable codebases.', href: 'https://www.typescriptlang.org/docs' },
  { name: 'React', description: 'Component-based UI library for fast, reusable interfaces.', href: 'https://react.dev' },
  { name: 'Next.js', description: 'React framework with SSR, routing, and full-stack support.', href: 'https://nextjs.org/learn' },
  { name: 'Tailwind CSS', description: 'Utility-first CSS for rapid, consistent UI building.', href: 'https://tailwindcss.com/docs' },
  { name: 'Vite', description: 'Lightning-fast build tool and local dev server.', href: 'https://vitejs.dev/guide' },
  { name: 'Git', description: 'Version control for tracking and managing code changes.', href: 'https://git-scm.com/doc' },
  { name: 'GitHub', description: 'Hosts repos and enables team collaboration and open source.', href: 'https://docs.github.com/en/get-started' },
  { name: 'Figma', description: 'Design and prototype UIs before writing any code.', href: 'https://www.figma.com/resources/learn-design' },
  { name: 'VS Code', description: "My go-to editor — fast, extensible, and developer-friendly.", href: 'https://code.visualstudio.com/docs' },
]

export default function Toolkit() {
  return (
    <section id="tech" className="py-20 bg-zinc-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-semibold mb-4">Developer Toolkit</h2>
        <p className="text-zinc-500 mb-12">The tools and technologies in my stack. Click any to start learning.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map(({ name, description, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-4 rounded-xl shadow text-left hover:shadow-md transition-all group"
            >
              <div className="w-5 h-5 mb-2 text-teal-600"></div>
              <h3 className="font-semibold text-xs text-zinc-900 mb-1 group-hover:text-teal-600">{name}</h3>
              <p className="text-zinc-400 text-xs leading-relaxed">{description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
