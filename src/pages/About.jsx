// Placeholder — we build this out properly in a later step.
import heroImage from '../assets/images/hero.jpeg'

export default function About() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex flex-col justify-between gap-12 text-center">
       <h1 className="text-4xl font-bold tracking-tight text-ink-900">I'm a {' '} 
        <span className="text-4xl font-bold tracking-tight text-brand-600"> passionate full-stack developer</span> 
       </h1>
       <p> currently studying Computer Engineering & IT at the University of Dar es Salaam(UDSM) with 6 months of experience in building web applications.
        I am currently working on learning machine learning & AI and its applications to modern software solutions
         with the goal of becoming a well-rounded Computer Engineer capable of designing, building, and securing technology from the user interface to the underlying infrastructure.
         I love turning complex problems into simple, beautiful, and intuitive solutions and when I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through technical writing.
       </p>
      </div>
      <div className="items-center">
        <h1 className="text-3xl text-brand-600 font-bold text-center ">WHAT I DO</h1>
      </div>

    </div>
  )
}
