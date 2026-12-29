import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { Button } from "@/components/button";
import { ProjectVisual } from "@/components/project-visual";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { site } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}/` },
    openGraph: {
      title: `${project.name} · ${site.shortName}`,
      description: project.summary,
      url: `${site.url}/work/${project.slug}/`,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { next } = getAdjacentProjects(slug);

  return (
    <>
      <article>
        <header className="case-hero wrap">
          <p className="kicker">
            {project.index} · {project.status} · {project.year}
          </p>
          <h1>
            {project.slug === "ask-me-anything"
              ? "Ask me anything — Building a voice-first AI assistant for enterprise field operations"
              : project.name}
          </h1>
          <p>{project.summary}</p>
          {project.links ? (
            <div className="case-actions">
              {project.links.map((link) => (
                <Button
                  key={link.href}
                  href={link.href}
                  variant="outline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </Button>
              ))}
            </div>
          ) : null}
          <div className="case-meta">
            <div>
              <p className="meta">Role</p>
              <p>{project.role}</p>
            </div>
            <div>
              <p className="meta">Stack</p>
              <p>{project.stack.join(" · ")}</p>
            </div>
          </div>
        </header>

        <div className="wrap case-visual">
          <ProjectVisual project={project} />
          {project.image ? (
            <p className="note">
              {project.image.caption}
            </p>
          ) : null}
        </div>

        <div className="wrap prose">
          {slug === "ask-me-anything" ? <AskMeAnythingCase /> : null}
          {slug === "salesgo-3" ? <SalesGoThreeCase /> : null}
          {slug === "salesgo-leads-visits" ? <LeadsVisitsCase /> : null}
          {slug === "xtg-pay" ? <XtgPayCase /> : null}
          {slug === "personal-finance" ? <FinanceCase /> : null}
          {slug === "salesgo-mis" ? <MisCase /> : null}

          {project.links ? (
            <section>
              <h2>Public links</h2>
              <div className="case-actions">
                {project.links.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    variant="secondary"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label}
                  </Button>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>

      <nav className="wrap next-project" aria-label="Project navigation">
        <Button href="/#work" variant="text">
          All work
        </Button>
        <Button href={`/work/${next.slug}/`} variant="secondary">
          Next: {next.name}
        </Button>
      </nav>
    </>
  );
}

function AskMeAnythingCase() {
  return (
    <>
      <section>
        <h2>01 — Overview</h2>
        <p>
          Ask me anything is a voice-first work assistant inside the existing
          SalesGO mobile application. A signed-in field employee can speak or
          type a request such as checking the day’s meetings, retrieving stored
          account facts, preparing for the next meeting, updating a one-to-one
          visit, scheduling a follow-up, drafting minutes, sending an invitation,
          or downloading a conveyance report.
        </p>
        <p>
          One request can contain more than one business action. The assistant
          collects missing information, validates required fields, shows the
          intended actions, and asks for confirmation before any write.
        </p>
      </section>

      <section>
        <h2>02 — The problem</h2>
        <p>
          Field work is repetitive and form-heavy. Recording a visit, booking a
          follow-up, writing minutes, sending an invite, looking up an account,
          or downloading a report each lives on a different screen. The cost is
          not only time. It is attention, especially when someone is between
          meetings.
        </p>
        <p>
          Natural language is useful here only if it stays attached to the same
          business rules as the existing forms. A fluent reply that invents an
          account, skips a mandatory field, or posts twice after a timeout would
          be worse than the original screens.
        </p>
      </section>

      <section>
        <h2>03 — The solution</h2>
        <p>
          The user states an intention in ordinary language. The assistant
          repairs obvious speech errors, decides whether the request is a read,
          a preference, or a business action, then fills what it can. Missing
          mandatory fields stay empty until the user supplies them. Weak account
          matches are shown for confirmation rather than chosen silently.
        </p>
        <p>
          When the plan is complete, the user reviews it and confirms. Only then
          do existing SalesGO use cases run. Spoken replies come after the text
          is ready, phrase by phrase, so the conversation does not wait for a
          full audio file.
        </p>
      </section>

      <section>
        <h2>04 — System architecture</h2>
        <p>
          The on-device model is an extractor, not an agent. It never receives
          an API client and never calls SalesGO. Reads and writes are separate.
          Conversation replies are assembled by planners from retrieved facts.
        </p>
        <ArchitectureDiagram />
      </section>

      <section>
        <h2>05 — Engineering challenges and solutions</h2>

        <div className="challenge">
          <h3>Recording crashes and live listening</h3>
          <p>
            <strong>Problem.</strong> Android speech recognition and text-to-speech
            fought over the audio session. Whisper-only listening also left a
            noticeable delay after the user finished speaking.
          </p>
          <p>
            <strong>Decision.</strong> Use the phone recognizer for live Android
            dictation, keep Whisper as a fallback, and give recording an explicit
            lifecycle.
          </p>
          <p>
            <strong>Implementation.</strong> A native channel handles Android
            live speech. Stop, cancel, and dispose always release the recorder.
            Heard text is repaired before routing.
          </p>
          <p>
            <strong>Result.</strong> Words can appear while the person is still
            speaking, and a failed phone recognizer still has an on-device path.
          </p>
        </div>

        <div className="challenge">
          <h3>Large models and fragile downloads</h3>
          <p>
            <strong>Problem.</strong> Bundling speech and voice models inflated
            the APK. Downloads could fail partway through.
          </p>
          <p>
            <strong>Decision.</strong> Download models once, store them locally,
            and make the fetch resumable.
          </p>
          <p>
            <strong>Implementation.</strong> Resume, retries, SHA-256 checks, and
            smaller Whisper fallbacks. The faster Kokoro model is limited to
            suitable Android devices and Wi-Fi.
          </p>
          <p>
            <strong>Result.</strong> The install stays smaller, and a dropped
            download does not have to start from zero.
          </p>
        </div>

        <div className="challenge">
          <h3>Natural voice responses</h3>
          <p>
            <strong>Problem.</strong> Early speech sounded robotic, and waiting
            for a full-response synthesis delayed the spoken reply.
          </p>
          <p>
            <strong>Decision.</strong> Move to Kokoro, synthesize phrase by
            phrase, and play PCM natively.
          </p>
          <p>
            <strong>Implementation.</strong> `sherpa_onnx` runs on a worker
            isolate. Android uses AudioTrack and iOS uses AVAudioEngine. Common
            phrases are cached. Phone TTS remains the fallback.
          </p>
          <p>
            <strong>Result.</strong> Speech can start from the first phrase
            instead of waiting for the entire reply.
          </p>
        </div>

        <div className="challenge">
          <h3>On-device model stability</h3>
          <p>
            <strong>Problem.</strong> Qwen extraction failed when a model session
            was reused and when the token window did not match the model file.
          </p>
          <p>
            <strong>Decision.</strong> Match the context window to the model,
            open a fresh chat for each extract, and keep a rule-based fallback.
          </p>
          <p>
            <strong>Implementation.</strong> Invalid JSON is dropped. Rules win
            when both rules and the model find a value. If the prompt would
            overflow, extraction stays on rules.
          </p>
          <p>
            <strong>Result.</strong> A later request no longer inherits leftover
            tokens from the previous extract.
          </p>
        </div>

        <div className="challenge">
          <h3>Reliable business actions</h3>
          <p>
            <strong>Problem.</strong> A network timeout could lead to a duplicate
            meeting if Retry posted again without checking the first outcome.
          </p>
          <p>
            <strong>Decision.</strong> Track each action separately. Never
            automatically retry a write after an uncertain result.
          </p>
          <p>
            <strong>Implementation.</strong> Successful actions stay completed
            when a dependent action fails. Retry first checks whether the visit
            or meeting already exists.
          </p>
          <p>
            <strong>Result.</strong> Partial success is preserved, and a timeout
            does not silently create a second record.
          </p>
        </div>

        <div className="challenge">
          <h3>Conversation and state</h3>
          <p>
            <strong>Problem.</strong> Conversation logic, planning, API calls,
            speech, and weather were difficult to manage in one controller.
          </p>
          <p>
            <strong>Decision.</strong> Introduce structured requests, validation,
            explicit conversation states, an orchestrator, and action executors.
          </p>
          <p>
            <strong>Implementation.</strong> An unfinished request can resume for
            the same signed-in user. The chat transcript is not stored.
          </p>
          <p>
            <strong>Result.</strong> Follow-up questions, confirmation, and
            execution share one state instead of competing paths.
          </p>
        </div>

        <div className="challenge">
          <h3>Business data accuracy</h3>
          <p>
            <strong>Problem.</strong> A weak account match could select the wrong
            customer.
          </p>
          <p>
            <strong>Decision.</strong> Accept only a unique exact or prefix
            match. Ambiguity and weak hits need an explicit choice.
          </p>
          <p>
            <strong>Implementation.</strong> Choices show identifying details.
            Mandatory fields remain empty until the user supplies them.
          </p>
          <p>
            <strong>Result.</strong> The assistant does not invent a customer or
            fill a required field with a guess.
          </p>
        </div>
      </section>

      <section>
        <h2>06 — Performance and optimization</h2>
        <p className="limitation">
          The figures below are device-specific debug measurements from an SM
          A528B test, not universal production benchmarks.
        </p>
        <ul>
          <li>Cached speech phrases started in approximately 60–170 ms.</li>
          <li>Uncached phrases took approximately 1.8–3.1 seconds for that phrase.</li>
          <li>Phrase gaps were measured at 0 ms in that test.</li>
          <li>
            Kokoro int8 synthesis measured approximately 1.7 seconds of
            processing per second of speech, compared with approximately 1.1
            seconds for full precision in the documented test.
          </li>
        </ul>
        <p>
          Those measurements justified the phrase pipeline, native PCM playback,
          cached common lines, and the faster Kokoro download on capable Android
          devices over Wi-Fi.
        </p>
      </section>

      <section>
        <h2>07 — Reliability and safety</h2>
        <ul>
          <li>Business writes wait for confirmation.</li>
          <li>Mandatory fields are validated against the same client rules as the existing forms.</li>
          <li>Duplicate checks and status checks run before a retry.</li>
          <li>Partial success is kept. A failed invite does not undo a successful schedule.</li>
          <li>Unfinished requests resume only for the same signed-in user.</li>
          <li>Read-only retrieval is separated from write operations.</li>
          <li>Existing authentication and encrypted API request handling stay on the SalesGO client.</li>
        </ul>
      </section>

      <section>
        <h2>08 — Technical limitations</h2>
        <ul>
          <li>One-to-one visit updates only. Group and bulk meeting updates remain on the existing Update Meeting screen.</li>
          <li>Check-in and GPS conveyance workflows remain on the existing screen.</li>
          <li>Voice understanding and replies remain in English.</li>
          <li>The web experience uses typed input and rule-based extraction.</li>
          <li>There is no free/busy API. An empty calendar does not prove someone is free.</li>
          <li>
            Weather currently uses a development and internal-testing provider
            arrangement and needs a backend proxy before public release.
          </li>
          <li>Qwen extracts meeting fields. It does not generate the assistant’s conversational responses.</li>
        </ul>
      </section>

      <section>
        <h2>09 — My contribution</h2>
        <p>
          I designed and implemented the Ask me anything assistant inside the
          existing SalesGO application. That included the conversation flow,
          request structuring and validation, on-device speech and extraction,
          native audio playback, model download and caching, action
          orchestration, and the reliability rules around confirmation, retries,
          and unfinished work.
        </p>
        <p>
          I did not independently create the SalesGO product, its authentication,
          encryption, or backend services. The assistant reuses those existing
          systems. Backend availability for minutes and invitations remains a
          server concern; the client reports those actions as unavailable until
          the server accepts them.
        </p>
      </section>
    </>
  );
}

function SalesGoThreeCase() {
  return (
    <>
      <section>
        <h2>Context</h2>
        <p>
          SalesGO 3.0 is the enterprise CRM used by field teams to manage
          meetings, visits, and day-to-day sales activity. It is a production
          Flutter application with Android, iOS, and web surfaces.
        </p>
      </section>
      <section>
        <h2>Business problem</h2>
        <p>
          Field teams need a mobile product that can authenticate securely,
          record visits against a real location and schedule, capture notes
          quickly, and stay observable after release. Those requirements sit on
          top of existing APIs and client-specific configuration.
        </p>
      </section>
      <section>
        <h2>My role</h2>
        <p>
          I worked as a Flutter developer on feature development, maintenance,
          integrations, security fixes, monitoring, and store releases. I did
          not own the entire product or the backend.
        </p>
      </section>
      <section>
        <h2>Engineering work</h2>
        <ul>
          <li>Authentication and two-factor authentication flows.</li>
          <li>Geofencing for visit check-in and check-out.</li>
          <li>Voice-to-text notes and media attachments on visit reporting.</li>
          <li>Push notifications for reminders.</li>
          <li>Digicard sharing through QR, messaging, email, or LinkedIn.</li>
          <li>REST API integration and reusable application components.</li>
          <li>VAPT remediation and security hardening.</li>
          <li>Firebase Crashlytics and Analytics.</li>
          <li>Play Console and App Store Connect release workflows.</li>
        </ul>
      </section>
      <section>
        <h2>Reliability and limitations</h2>
        <p>
          This is enterprise client software. Screenshots on this page come from
          the previous public portfolio and use sample names. They are not a
          substitute for a freshly sanitized production capture.
        </p>
      </section>
    </>
  );
}

function LeadsVisitsCase() {
  return (
    <>
      <section>
        <h2>Context</h2>
        <p>
          SalesGO Leads and SalesGO Visits are related field products: one
          focused on lead management, the other on visit execution. Both are
          Flutter applications connected to existing SalesGO services.
        </p>
      </section>
      <section>
        <h2>My contribution</h2>
        <p>
          On Leads, I implemented the Flutter frontend, translating product and
          design requirements into reusable components, dynamic fields, LinkedIn
          integration, REST flows, and push notifications. On Visits, I
          developed and enhanced field workflows rather than owning the whole
          application history.
        </p>
      </section>
      <section>
        <h2>Collaboration</h2>
        <p>
          The work involved UI/UX, product, backend, and QA. Feature decisions
          followed client workflows, not only screen layouts.
        </p>
      </section>
      <section>
        <h2>Limitations of this case study</h2>
        <p>
          I am describing my contribution, not claiming sole ownership of either
          product. Client-count or revenue claims from older portfolio copy are
          omitted here until they can be restated with current evidence.
        </p>
      </section>
    </>
  );
}

function XtgPayCase() {
  return (
    <>
      <section>
        <h2>Context</h2>
        <p>
          XTG Pay is a mobile payment-related application I developed from
          scratch. This case study stays within the confirmed scope: application
          structure, authentication, separate Store Owner and Customer login
          flows, and RabbitMQ-based push notification integration.
        </p>
      </section>
      <section>
        <h2>What I built</h2>
        <ul>
          <li>Application structure and primary user flows.</li>
          <li>Authentication.</li>
          <li>Separate Store Owner and Customer login paths.</li>
          <li>Push notification integration using RabbitMQ.</li>
        </ul>
      </section>
      <section>
        <h2>What this page does not claim</h2>
        <p>
          It does not claim payment-processor certifications, settlement
          architecture, compliance status, or production scale. Those details
          are not part of the available project record.
        </p>
      </section>
      <section>
        <h2>Assets needed</h2>
        <p className="limitation">
          Sanitized screenshots of the Store Owner and Customer flows are still
          needed. No public store listing was available during this rebuild.
        </p>
      </section>
    </>
  );
}

function FinanceCase() {
  return (
    <>
      <section>
        <h2>Status</h2>
        <p className="limitation">
          This is a personal project in development. It is not presented as a
          released product. Features below are separated into intended work and
          unverified implementation.
        </p>
      </section>
      <section>
        <h2>Intended product</h2>
        <ul>
          <li>Import transaction SMS notifications generated after UPI payments.</li>
          <li>Categorize transactions.</li>
          <li>Show daily and monthly spending summaries.</li>
          <li>Google sign-in and Firebase integration.</li>
          <li>Biometric authentication on later app launches.</li>
          <li>Optional encrypted Firebase backup.</li>
          <li>Monthly summaries and spending insights using a local LLM.</li>
        </ul>
      </section>
      <section>
        <h2>What is not claimed</h2>
        <p>
          Encryption is not described as complete. Backup is not described as
          production-secure. The application is not described as publicly
          released. During this rebuild I could not inspect a local source tree
          for the finance app, so no intended feature is marked as implemented.
        </p>
      </section>
    </>
  );
}

function MisCase() {
  return (
    <>
      <section>
        <h2>Context</h2>
        <p>
          SalesGO also has web and dashboard surfaces for operational visibility:
          KPI tracking, reports, and campaign information. Later web work uses a
          shared SalesGO component library and view-model style feature
          structure.
        </p>
      </section>
      <section>
        <h2>Confirmed technical notes</h2>
        <ul>
          <li>Flutter is used for the dashboard and web experiences.</li>
          <li>The MIS dashboard project uses Riverpod, Dio, and GoRouter.</li>
          <li>The later SalesGO web application consumes a shared component catalog described as salesgowidgetbook.</li>
          <li>Feature folders in the later web app include view models for dashboards, reports, accounts, and related screens.</li>
        </ul>
      </section>
      <section>
        <h2>My contribution</h2>
        <p>
          I designed and developed MIS dashboard work for KPIs, reports, and
          campaigns, and I have continued Flutter web work around reusable
          interface components. I am not presenting this as sole ownership of
          every SalesGO web surface.
        </p>
      </section>
      <section>
        <h2>Assets needed</h2>
        <p className="limitation">
          Sanitized dashboard and report screenshots are still needed. No
          dashboard capture was present in the previous portfolio assets.
        </p>
      </section>
    </>
  );
}
