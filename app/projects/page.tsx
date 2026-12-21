/*
const SELECTED_PROJECTS = [
  {
    name: "The Mycelium Protocol",
    role: "Technical Lead · Decentralized",
    description:
      "Interactive spatial protocol exploring decentralized network topologies and real-time shader visualization.",
    stack: ["React", "Three.js", "GLSL"],
  },
  {
    name: "Vascular Dynamics",
    role: "Case 004 · Simulation",
    description:
      "Real-time procedural growth and fluid transport study built with custom compute shaders.",
    stack: ["Unity", "C#", "Shaders"],
  },
  {
    name: "Structural Photosynthesis",
    role: "Generative · Archival Study",
    description:
      "Machine learning experiments modeling light capture and organic branching structures.",
    stack: ["Python", "TensorFlow"],
  },
];

const MINOR_EXPERIMENTS = [
  { name: "Neural Roots", tech: "P5.js" },
  { name: "Petal Shaders", tech: "GLSL" },
  { name: "Seedling CLI", tech: "Go" },
  { name: "Pollen Data Viz", tech: "D3.js" },
  { name: "Chlorophyll API", tech: "Rust" },
];
*/

export default function ProjectsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-12 space-y-12">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Projects
        </h1>
        <p className="text-sm text-ink-secondary max-w-xl">
          Selected software work, visual studies, and smaller technical
          experiments.
        </p>
      </header>

      <section className="border border-border bg-surface px-5 py-4 space-y-1.5">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
          Status: Empty for now
        </p>
        <p className="text-sm text-ink-secondary leading-relaxed">
          Nothing listed here yet — come back later once I add projects and
          write-ups.
        </p>
      </section>

      {/*
      <section className="space-y-3">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pb-2 border-b border-border">
          Selected
        </h2>

        <ul className="divide-y divide-border">
          {SELECTED_PROJECTS.map((project, index) => (
            <li key={project.name} className="py-5 space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-base font-semibold text-ink">
                    {project.name}
                  </h3>
                </div>
                <span className="font-mono text-xs text-ink-muted">
                  {project.role}
                </span>
              </div>

              <p className="text-sm text-ink-secondary leading-relaxed sm:pl-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1 sm:pl-7 font-mono text-xs text-ink-muted">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="border border-border bg-surface px-1.5 py-0.5 text-ink"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted pb-2 border-b border-border">
          Minor Experiments
        </h2>

        <ul className="divide-y divide-border">
          {MINOR_EXPERIMENTS.map((item) => (
            <li
              key={item.name}
              className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
            >
              <span className="text-ink font-medium">{item.name}</span>
              <span className="font-mono text-xs text-ink-muted">
                {item.tech}
              </span>
            </li>
          ))}
        </ul>
      </section>
      */}
    </main>
  );
}
