const skills = [
  {
    title: 'HTML & CSS',
    description: 'Semantic markup and styling — layouts, animations, and visual design from scratch.',
  },
  {
    title: 'JavaScript',
    description: 'Interactivity, DOM manipulation, API calls, and dynamic user experiences.',
  },
  {
    title: 'React',
    description: 'Component-based UIs with efficient state management and fast rendering.',
  },
  {
    title: 'Tailwind CSS',
    description: 'Utility-first styling for consistent, responsive designs built directly in markup.',
  },
  {
    title: 'Responsive Design',
    description: 'Layouts that look great on every screen — mobile, tablet, and desktop.',
  },
  {
    title: 'Git & GitHub',
    description: 'Version control, branching, and collaboration on open-source and team projects.',
  },
  {
    title: 'Agentic Engineering',
    description: 'Building and shipping software alongside AI agents to automate and accelerate development.',
  },
  {
    title: 'Figma',
    description: 'Wireframing, prototyping, and translating UI designs into clean, pixel-perfect code.',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-zinc-100">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-semibold text-center mb-4">Skills &amp; Expertise</h2>
        <p className="text-center text-zinc-500 mb-12">Frontend technologies and tools I work with every day.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {skills.map(({ title, description }) => (
            <div key={title} className="bg-white p-5 rounded-2xl shadow hover:shadow-md transition-shadow">
              <div className="w-8 h-8 mb-3 text-teal-600"></div>
              <h3 className="font-semibold text-base mb-1 text-zinc-900">{title}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
