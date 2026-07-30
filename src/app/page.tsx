import { Navbar } from "./components/Navbar";
import { TerminalPrompt } from "./components/TerminalPrompt";
import { SectionTitle } from "./components/SectionTitle";
import { AbilityTable } from "./components/AbilityTable";
import { ProjectCard } from "./components/ProjectCard";

const projects = [
    {
      id: "I",
      title: "personal website",
      href: "https://github.com/Andromeda0105",
      description: "This website is my first project",
      tags: ["Next.js", "React", "Tailwind CSS"],
    },
    {
      id: "II",
      title: "another project",
      href: "https://github.com/Andromeda0105",
      description: "Another project description",
      tags: ["TypeScript", "CSS"],
    },
  ];

export default function Home() {
  return (
    <main className="min-h-screen bg-pink-mist text-main">
      <Navbar />
      <TerminalPrompt />

      <section id="about" className="min-h-screen px-4 py-24">
        <SectionTitle>about</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body-big text-of-text">
            I am
          </p>
        </div>
        <SectionTitle className="mt-8">education</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body-big text-of-text">
            National taiwan university (2024~)
          </p>
          <p className="font-body text-body text-of-nav-text">
            College: Electrical Engineering & Computer Science<br/>
            major in Computer Science & Information Engineering
          </p>
        </div>
        <SectionTitle className="mt-8">ability</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <AbilityTable/>
        </div>
      </section>

      <section id="projects" className="min-h-screen px-4 py-24">
        <SectionTitle>projects</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <div className="mx-auto mt-8 w-[700px] max-w-full">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                id={project.id}
                title={project.title}
                href={project.href}
                description={project.description}
                tags={project.tags}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen px-4 py-24">
        <SectionTitle>contact</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body text-of-text">contact info</p>
        </div>
      </section>
    </main>
  );
}
