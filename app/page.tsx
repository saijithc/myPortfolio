import { Button } from "@/components/button";
import { ProjectVisual } from "@/components/project-visual";
import { expertise, experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function HomePage() {
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow">{site.location}</p>
        <h1>{site.shortName}</h1>
        <p className="hero-role">{site.role}</p>
        <div className="hero-copy">
          <p>{site.positioning}</p>
          <div>
            <div className="hero-actions">
              <Button href="#work">Selected work</Button>
              <Button href={site.resumePath} variant="secondary" download>
                Download résumé
              </Button>
              <Button href="#contact" variant="outline">
                Contact
              </Button>
            </div>
            <div className="hero-aside">
              <span>
                {site.titleAtCompany}, {site.company}
              </span>
              <span>Since {site.started}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Selected work</p>
            <h2>The work, with the engineering left in.</h2>
            <p>
              Conversation state, native audio, validation, enterprise
              workflows, and release discipline.
            </p>
          </div>

          {featured.map((project, index) => (
            <article
              className={`project ${project.visual === "flagship" ? "flagship" : ""} ${
                index % 2 === 1 ? "reverse" : ""
              }`}
              key={project.slug}
            >
              <div className="project-copy">
                <p className="kicker">
                  {project.index} · {project.status}
                </p>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <p>{project.role}</p>
                <ul className="stack">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Button href={`/work/${project.slug}/`} variant="secondary">
                  Read case study
                </Button>
              </div>
              <ProjectVisual project={project} />
            </article>
          ))}

          <p className="related-work">
            <Button href="/work/salesgo-mis/" variant="text">
              Also: SalesGO MIS and web dashboards
            </Button>
          </p>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="wrap experience-grid">
          <div>
            <p className="kicker">Experience</p>
            <h2 className="section-title">{experience.company}</h2>
            <p className="timeline-meta">
              {experience.role} · {experience.period}
            </p>
          </div>
          <div>
            <p className="muted">{experience.summary}</p>
            <ul className="plain-list">
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="note experience-note">
              <strong>{experience.hackathon.title}.</strong> {experience.hackathon.body}
            </div>
            <p className="muted experience-earlier">
              Earlier: {experience.earlier.role} at {experience.earlier.company},{" "}
              {experience.earlier.period}. {experience.earlier.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="section" id="expertise">
        <div className="wrap">
          <div className="section-head">
            <p className="kicker">Technical expertise</p>
            <h2>What I can discuss in an interview.</h2>
          </div>
          <div className="expertise-grid">
            {expertise.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.items.join(" · ")}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap about-grid">
          <div>
            <p className="kicker">About</p>
            <h2 className="section-title">Practical software, carefully finished.</h2>
            <p className="muted">
              I like building products that people use during a working day, then
              staying with the awkward parts: audio sessions, retries, incomplete
              data, and release checks. Outside work I spend time on photography,
              videography and editing, cycling, and reading.
            </p>
            <p className="muted">
              {experience.education.degree}, {experience.education.school},{" "}
              {experience.education.period}.
            </p>
          </div>
          <img
            className="portrait"
            src="/images/profile.jpg"
            alt={`${site.name}, Flutter and mobile software engineer`}
            width={800}
            height={800}
          />
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap contact-grid">
          <h2 className="contact-close">
            Have an interesting product or engineering challenge? Let’s talk.
          </h2>
          <div>
            <div className="inline-actions">
              <Button href={`mailto:${site.email}`}>Email</Button>
              <Button href={site.linkedin} variant="secondary" target="_blank" rel="noreferrer">
                LinkedIn
              </Button>
              <Button href={site.github} variant="outline" target="_blank" rel="noreferrer">
                GitHub
              </Button>
              <Button href={site.resumePath} variant="outline" download>
                Résumé
              </Button>
            </div>
            <p className="muted contact-meta">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              {" · "}
              {site.location}
              {" · "}
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
