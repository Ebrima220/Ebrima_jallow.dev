const projects = [
  { id: 1, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
  { id: 2, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
  { id: 3, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
  { id: 4, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
  { id: 5, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
  { id: 6, title: 'Project Title', description: 'A short description of what this project does, the problem it solves, and the tech stack used to build it.', demo: '#' },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-semibold mb-4 text-center">Projects</h2>
        <p className="text-zinc-500 mb-12 text-center">A selection of things I've built. More coming soon.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {projects.map(({ id, title, description, demo }) => (
            <div key={id} className="bg-zinc-100 rounded-2xl overflow-hidden shadow hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-zinc-200 h-52 w-full flex items-center justify-center text-zinc-400 text-sm">
                Project Image
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-semibold text-base text-zinc-900 mb-2">{title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed flex-1">{description}</p>
                <div className="mt-5">
                  <a
                    href={demo}
                    className="inline-flex items-center gap-1 px-3 py-1.5 border border-zinc-300 rounded-full text-zinc-500 text-xs font-medium hover:border-zinc-400 hover:text-zinc-700 transition-colors"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
