import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const projects = [
  {
    id: 1,
    title: 'NafaCare',
    description: 'A private AI health assistant for checking symptoms, finding nearby health centers, and requesting to speak with a healthcare professional.',
    image: '/images/nafa-care.png',
    demo: 'https://nafa-care.vercel.app/',
  },
  {
    id: 2,
    title: 'FX Risk Calculator',
    description: 'A trading tool that turns account size, entry, stop loss, and take profit into a risk percentage and clear trade advice.',
    image: '/images/fx-risk-calculator.png',
    demo: 'https://fx-risk-calculator-rho.vercel.app/',
  },
  {
    id: 3,
    title: 'FitLife Gambia',
    description: 'A fitness center site for Kololi with membership plans, facilities, class schedules, and personal training.',
    image: '/images/fitlife-gambia.png',
    demo: 'https://fitlife-gambia.vercel.app/service.html',
  },
  { id: 4, empty: true },
  { id: 5, empty: true },
  { id: 6, empty: true },
]

function ProjectCard({ project }) {
  const { title, description, image, demo } = project

  return (
    <Card className="gap-0 bg-zinc-100 py-0 shadow ring-0 transition-shadow hover:shadow-md dark:bg-zinc-900">
      <img
        src={image}
        alt={`${title} preview`}
        className="h-52 w-full object-cover object-top"
      />
      <CardHeader className="pt-6">
        <CardTitle className="text-zinc-900 dark:text-zinc-50">{title}</CardTitle>
        <CardDescription className="leading-relaxed text-zinc-500 dark:text-zinc-400">{description}</CardDescription>
      </CardHeader>
      <CardContent className="pb-6">
        <Button variant="outline" size="sm" className="rounded-full" asChild>
          <a href={demo} target="_blank" rel="noopener noreferrer">Live Demo</a>
        </Button>
      </CardContent>
    </Card>
  )
}

function EmptyProjectCard() {
  return (
    <Card className="min-h-72 border border-dashed border-zinc-300 bg-zinc-100 shadow-none ring-0 dark:border-zinc-700 dark:bg-zinc-900" aria-label="Empty project slot" />
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20 bg-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-semibold mb-4 text-center text-zinc-900 dark:text-zinc-50">Projects</h2>
        <p className="text-zinc-500 mb-12 text-center dark:text-zinc-400">A selection of things I've built. More coming soon.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            project.empty ? <EmptyProjectCard key={project.id} /> : <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
