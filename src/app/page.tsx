import { Navbar } from "./components/Navbar";
import { TerminalPrompt } from "./components/TerminalPrompt";
import { SectionTitle } from "./components/SectionTitle";
import { AbilityTable } from "./components/AbilityTable";
import { ProjectCard } from "./components/ProjectCard";
import { ContactItem } from "./components/ContactItem";
import { BackgroundDecor } from "./components/BackgroundDecor";

const projects = [
    {
      id: "I",
      title: "personal website",
      href: "https://github.com/Andromeda0105/personal-website",
      description: "This website is my first project",
      tags: ["Next.js", "React", "Tailwind CSS"],
    },
  ];

const contacts = [
  {
    title: "github",
    handle: "Andromeda0105",
    href: "https://github.com/Andromeda0105",
    icon: "",
  },
  {
    title: "instagram",
    handle: "@andromeda_0501",
    href: "https://www.instagram.com/andromeda_0501",
    icon: "",
  },
  {
    title: "email",
    handle: "0501dylan.andromeda@gmail.com",
    href: "mailto:0501dylan.andromeda@gmail.com",
    icon: "",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-pink-mist text-main">
      <BackgroundDecor detail={true}/>
      <Navbar />
      <TerminalPrompt />

      <section id="about" className="relative z-10 min-h-screen px-4 py-24">
        <SectionTitle>about</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <p className="font-body text-body-big text-of-text">
            Hello, I am a computer science student interested in cybersecurity, systems, and software development. Besides the field of information technology, I am also interested in physics.<br/>
            I&apos;m currently learning how to create projects and exploring technologies in the information field.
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
            minor in Physics
          </p>
        </div>
        <SectionTitle className="mt-8">ability</SectionTitle>
        <div className="mx-auto mt-8 w-[700px] max-w-full">
          <AbilityTable/>
        </div>
      </section>

      <section id="projects" className="relative z-10 min-h-screen px-4 py-24">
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

      <section id="contact" className="relative z-10 min-h-screen px-4 py-24">
        <SectionTitle>contact</SectionTitle>
        <div className="mx-auto mt-10 w-[700px] max-w-full">
          <div className="mx-auto overflow-hidden rounded-lg border-2 border-of-stroke bg-[#ffeef4]/50">
            {contacts.map((contact) => (
              <ContactItem key={contact.title} {...contact} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
