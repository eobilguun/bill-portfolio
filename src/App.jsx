const projects = [
  {
    title: "Housing ETL Pipeline",
    description:
      "Built an end-to-end data pipeline for collecting, cleaning, transforming, and organizing housing data for analysis.",
    tech: "Python · SQL · pandas · ETL · Data Engineering",
    github: "https://github.com/eobilguun/housing-data-pipeline",
  },
  {
    title: "Alumni Engagement Dashboard",
    description:
      "Created a data analytics project to track alumni engagement activity, organize metrics, and support outreach decision-making.",
    tech: "Python · SQL · API Integration · Dashboards",
    github: "https://github.com/eobilguun/Alumni-Engagement-Dashboard",
  },
  {
    title: "Help Desk AI Tool",
    description:
      "Planned an AI-assisted tool for summarizing support tickets, identifying issue types, and drafting response suggestions.",
    tech: "Python · NLP · Generative AI · Automation",
    github: "#",
  },
];

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-sm font-semibold text-white sm:text-base">
            Bill Erdene Ochir
          </a>

          <div className="hidden gap-6 text-sm text-slate-300 sm:flex">
            <a href="#about" className="hover:text-blue-400">
              About
            </a>
            <a href="#projects" className="hover:text-blue-400">
              Projects
            </a>
            <a href="#skills" className="hover:text-blue-400">
              Skills
            </a>
            <a href="#contact" className="hover:text-blue-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-20">
        <p className="mb-5 text-sm font-medium uppercase tracking-widest text-blue-400">
          Data Science · Data/AI Engineering · Analytics
        </p>

        <h1 className="mb-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Hi, I’m Bill Erdene Ochir.
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          I’m a Data Science graduate student at Johns Hopkins University with a
          background in computer science, data engineering, analytics, and
          technical support. I build projects involving ETL pipelines, SQL, APIs,
          dashboards, machine learning, and AI-assisted workflows.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-xl bg-blue-500 px-5 py-3 font-medium text-white transition hover:bg-blue-400"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-blue-400 hover:text-white"
          >
            Contact Me
          </a>

          <a
            href="/Bilguun_ErdeneOchir_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-blue-400 hover:text-white"
          >
            Resume
          </a>

          <a
            href="https://github.com/eobilguun"
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-blue-400 hover:text-white"
          >
            GitHub
          </a>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-t border-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">About Me</h2>

          <div className="max-w-3xl space-y-5 text-base leading-8 text-slate-300">
            <p>
              I’m a data science graduate student at Johns Hopkins University
              with a foundation in computer science, mathematics, and technical
              problem-solving. I earned my B.S. in Computer Science with a minor
              in Mathematics from the University of San Diego, where I also
              gained hands-on experience in IT support by troubleshooting
              systems, documenting issues, and helping users solve technical
              problems.
            </p>

            <p>
              My main interests are data engineering, analytics, machine
              learning, and AI-assisted workflows. I enjoy building projects that
              turn messy or disconnected data into organized pipelines, useful
              insights, and practical tools that support better decision-making.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-24 border-t border-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-10">
            <h2 className="mb-3 text-3xl font-bold tracking-tight">
              Featured Projects
            </h2>
            <p className="max-w-2xl text-slate-400">
              A selection of projects focused on data pipelines, analytics,
              APIs, dashboards, and AI-assisted workflows.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                tech={project.tech}
                github={project.github}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 border-t border-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-10">
            <h2 className="mb-3 text-3xl font-bold tracking-tight">Skills</h2>
            <p className="max-w-2xl text-slate-400">
              Technical areas I use across data engineering, analytics, and
              machine learning projects.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <SkillCard
              title="Languages"
              skills="Python, SQL, Java, JavaScript, C++"
            />

            <SkillCard
              title="Data & Analytics"
              skills="pandas, NumPy, scikit-learn, EDA, dashboards, KPI reporting"
            />

            <SkillCard
              title="Data Engineering"
              skills="ETL pipelines, APIs, PostgreSQL, SQLite, Docker, Airflow, Git"
            />

            <SkillCard
              title="AI / Machine Learning"
              skills="Machine learning, NLP, generative AI tools, model evaluation"
            />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-slate-900">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="mb-4 text-3xl font-bold tracking-tight">Contact</h2>

          <p className="mb-8 max-w-2xl text-slate-300">
            I’m open to data engineering, data analyst, and AI-focused
            opportunities.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/bill-erdene-ochir/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700 px-5 py-3 text-blue-400 transition hover:border-blue-400 hover:text-blue-300"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/eobilguun"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700 px-5 py-3 text-blue-400 transition hover:border-blue-400 hover:text-blue-300"
            >
              GitHub
            </a>

            <a
              href="/Bilguun_ErdeneOchir_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-slate-700 px-5 py-3 text-blue-400 transition hover:border-blue-400 hover:text-blue-300"
            >
              Resume
            </a>

            <a
              href="mailto:berdeneochir@sandiego.edu"
              className="rounded-xl border border-slate-700 px-5 py-3 text-blue-400 transition hover:border-blue-400 hover:text-blue-300"
            >
              Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ title, description, tech, github }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500">
      <h3 className="mb-4 text-xl font-semibold leading-7">{title}</h3>

      <p className="mb-5 flex-grow text-sm leading-6 text-slate-300">
        {description}
      </p>

      <p className="mb-6 text-sm leading-6 text-blue-400">{tech}</p>

      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        className="text-sm font-medium text-slate-200 hover:text-blue-400"
      >
        View Project →
      </a>
    </div>
  );
}

function SkillCard({ title, skills }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h3 className="mb-3 text-lg font-semibold text-blue-400">{title}</h3>
      <p className="leading-7 text-slate-300">{skills}</p>
    </div>
  );
}

export default App;