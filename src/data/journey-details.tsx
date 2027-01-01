import type { ComponentType } from 'react'
import { image } from './images'
// The standalone three.js page, emitted as its own file and framed below. It
// stays a plain HTML document on purpose: it draws with the r128 global build
// off a CDN, which does not mix with the module three this app bundles.
import muscoToy from '../assets/misc/musco.html?url'

/** Papers out of the robotics lab, newest link first, for the Ames stop. */
const publications = [
  {
    title: 'Sampling-based Optimized Adaptive Discretization and its Applications in Robotics',
    venue: "Master's thesis",
    href: 'https://dr.lib.iastate.edu/entities/publication/4abbe936-fea3-4c02-884c-3992af0a4962',
  },
  {
    title: 'Rethink Repeatable Measures of Robot Performance With Statistical Query',
    venue: 'IEEE Transactions on Robotics',
    href: 'https://ieeexplore.ieee.org/document/11304172',
  },
  {
    title: 'Post-Convergence Sim-to-Real Policy Transfer: A Principled Alternative to Cherry-Picking',
    venue: 'arXiv',
    href: 'https://arxiv.org/abs/2504.15414',
  },
]

/** Days out with the Source Allies team, for the apprenticeship stop. */
const sourceAlliesEvents = [
  { file: 'sai_cross_country.webp', caption: 'Cross country, Des Moines Corporate Games' },
  { file: 'sai_road_race.webp', caption: 'Road race 5K, bronze' },
  { file: 'sai_ragbrai.webp', caption: 'RAGBRAI' },
]

/** Iowa State's write-up on the lab. */
const LAB_ARTICLE =
  'https://www.news.iastate.edu/news/value-physical-intelligence-how-researchers-are-working-safely-advance-capabilities-humanoid'

/** The Malaysian food I grew up on, for the Penang stop. */
const penangFood = [
  {
    file: 'nasi_lemak.webp',
    name: 'Nasi lemak',
  },
  {
    file: 'roti_canai.webp',
    name: 'Roti canai',
  },
  {
    file: 'prawn_mee.webp',
    name: 'Prawn mee',
  },
  {
    file: 'pan_mee.webp',
    name: 'Pan mee',
  },
]

/** What a stop or chapter opens into. JourneyDetail styles the bare tags. */
export const journeyDetails: Record<string, ComponentType> = {
  penang: () => (
    <>
      <h3>Growing up in Penang</h3>
      <p>Having lived there for 16 years, I can say I am deeply connected to its culture, community, and most importantly, the <b>FOOD</b>. I encourage everyone to visit if they get the chance.</p>

      <h4>The food I miss</h4>
      <div className="grid gap-5 sm:grid-cols-2">
        {penangFood.map((dish) => (
          <figure key={dish.file}>
            <img
              src={image(dish.file)}
              alt={dish.name}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3]"
            />
            <figcaption className="mt-2.5">
              <span className="text-sm text-muted">{dish.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  ),

  isu: () => (
    <>
      <h3>Iowa State University</h3>
      <p>BSc in Bioinformatics (Aug 2020 to May 2023), then an MSc in Computer Science (Aug 2023 to Dec 2025).</p>

      {/* Portrait, so it is boxed rather than run full width — at the panel's
          width it would push everything below it off the first screen. */}
      <div className="mx-auto max-w-[20rem]">
        <img src={image('graduate.webp')} alt="At my Iowa State graduation." loading="lazy" decoding="async" />
      </div>

      <h4>Graduate Research and Teaching Assistant</h4>
      <p>Courses I taught:</p>
      <ul>
        <li>COMS 1270: Introduction to Python Programming</li>
        <li>COMS 3110: Introduction to the Design and Analysis of Algorithms</li>
        <li>COMS 5740: Introduction to Machine Learning</li>
      </ul>
      <p>Awarded the Teaching Excellence Award in Fall 2024.</p>

      <h4>Research</h4>
      <p>
        I worked under Dr Bowen Weng on adaptive discretization and safety testing techniques in robotics, to
        improve real-world applicability and efficiency. The robots I worked with were Unitree's Go2, G1 and H1-2.
      </p>

      <h4>Publications</h4>
      <ul>
        {publications.map((paper) => (
          <li key={paper.href}>
            <a href={paper.href} target="_blank" rel="noopener noreferrer">
              {paper.title}
            </a>
            <span className="text-muted">, {paper.venue}</span>
          </li>
        ))}
      </ul>

      <p>
        <a href={LAB_ARTICLE} target="_blank" rel="noopener noreferrer">
          More about the robotics lab ↗
        </a>
      </p>
    </>
  ),

  'source-allies': () => (
    <>
      <h3>Source Allies</h3>
      <p>I joined as a Software Engineer Apprentice, alongside six other apprentices.</p>

      <img
        src={image('sai_apprentice.webp')}
        alt="The Source Allies apprentice cohort."
        loading="lazy"
        decoding="async"
      />

      <p>
        Coming into tech from outside it, I was overwhelmed at first by how much there was to pick up: technical
        skills, industry knowledge and software development practice all at once. Over the apprenticeship I got to
        work across infrastructure as code and cloud services, event-driven architecture, authentication and
        observability, and full-stack AI, all in a consulting environment.
      </p>

      <h4>What I worked on</h4>
      <ul>
        <li>
          Set up Azure Functions and Service Bus with Terraform so the HR tool and its dependent systems could exchange
          messages asynchronously, through events. That cut the response times between them.
        </li>
        <li>
          Switched internal tools from long-lived secrets to OIDC authentication, and added monitoring with Slack
          alerts so issues were caught sooner.
        </li>
        <li>
          Gave a FastAPI and React chatbot multi-session support and a retrieval-augmented generation (RAG) pipeline
          over GitHub repositories, which made its answers more accurate.
        </li>
      </ul>

      <h4>And it was eventful</h4>
      <p>
        There was always something on: plenty of internal events, and the Des Moines Corporate Games, where I ran
        cross country and the road race 5K on the Source Allies team. I came away from the 5K with a bronze medal.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {sourceAlliesEvents.map((event) => (
          <figure key={event.file}>
            <img
              src={image(event.file)}
              alt={event.caption}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3]"
            />
            <figcaption className="mt-2 text-sm text-muted">
              {event.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  ),

  musco: () => (
    <>
      <h3>Musco Lighting, Emerging Tech</h3>
      <p>
        I joined the Emerging Tech team as a Software Developer, working on Umpire Assist, an AI-powered
        technology that helps umpires call balls and strikes for youth baseball and softball.
      </p>

      <h4>What I have worked on so far</h4>
      <ul>
        <li>
          Moved cloud-to-edge communication for 200+ field devices from tunneled HTTP to MQTT RPC (AWS IoT Core,
          Eclipse Mosquitto), so sending a command no longer depends on a network tunnel. That included refactoring
          30+ device endpoints into services shared by both protocols.
        </li>
        <li>
          Added Pact contract tests to every microservice's GitLab CI/CD pipeline. A can-i-deploy check gates each
          deploy, so incompatible API and message changes are blocked before they reach test or production.
        </li>
        <li>
          Built a containerized Go service that routes 200k+ telemetry messages a day from devices to downstream REST
          services. It long-polls SQS, routes by MQTT topic pattern, and sends non-transient failures to a dead-letter
          queue.
        </li>
        <li>
          Added live download progress for Docker images and ML model weights to the status telemetry sent over MQTT,
          so the frontend can show software updates on every field device in real time.
        </li>
      </ul>

      <h4>ScoreCast, an internal hackathon</h4>
      <p>
        The goal was to build a flexible scoreboard system: many sports, cloud-connected devices, ads and video, and custom
        overlays. My team built ScoreCast, a display page that shows the scoreboard and a control page that drives
        it live from any device.
      </p>
      <img
        src={image('scorecast.webp')}
        alt="The ScoreCast scoreboard."
        loading="lazy"
        decoding="async"
      />
      <p>
        Built with JavaScript, React and Tailwind CSS, on a Supabase Postgres database. Its built-in websockets
        push every change from the control page to the display page as it happens.
      </p>

      <h4>On the side</h4>
      <p>
        A small three.js page: the word MUSCO sits on the ground, and clicking any letter blows the whole thing off
        the screen. Drag to orbit, scroll to zoom. Feel free to try it out.
      </p>
      {/* Sandboxed to scripts only: the toy needs none of this page, and this
          page should not be reachable from it. */}
      <iframe
        src={muscoToy}
        title="MUSCO, a three.js toy"
        loading="lazy"
        sandbox="allow-scripts"
        className="block h-[min(65svh,30rem)] w-full rounded-md border border-line bg-ink"
      />
      <p className="!mt-3">
        <a href={muscoToy} target="_blank" rel="noopener noreferrer">
          Open full screen ↗
        </a>
      </p>
    </>
  ),
}
