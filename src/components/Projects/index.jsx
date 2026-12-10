import {
  SiHtml5,
  SiSass,
  SiJavascript,
  SiReact,
  SiThreedotjs,
  SiWebgl,
  SiFirebase,
  SiWebpack,
  SiSimpleicons,
  SiFontawesome
} from 'react-icons/si';
import { FaScrewdriverWrench } from 'react-icons/fa6';
import rectangle from './rectangle.svg';
import './styles.scss';

const PORTFOLIO_TECH_ICONS = [
  { name: 'HTML5', Icon: SiHtml5 },
  { name: 'SASS', Icon: SiSass },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'React', Icon: SiReact },
  { name: 'Three.js', Icon: SiThreedotjs },
  { name: 'WebGL', Icon: SiWebgl },
  { name: 'Firebase', Icon: SiFirebase },
  { name: 'Webpack', Icon: SiWebpack },
  { name: 'Simple Icons', Icon: SiSimpleicons },
  { name: 'Fontawesome', Icon: SiFontawesome }
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects__content">
        <h2 className="projects__heading">
          <FaScrewdriverWrench className="projects__heading-icon" aria-hidden="true" />
          <span className="projects__heading-text">
            <span className="accent">Pro</span>jects
          </span>
        </h2>

        <div className="projects__list">
          {/* Portfolio Website */}
          <article className="project">
            <div className="project__content">
              <h3 className="project__heading">
                <span className="accent">Portfolio</span> Website
              </h3>

              <div className="project__body">
                <a href="https://github.com/cs-schmidt/portfolio-website">
                  <img
                    className="project__photo"
                    src={rectangle}
                    alt="Portfolio website landing"
                  />
                </a>

                <div className="project__summary">
                  <p>
                    You&apos;re here—my interactive web profile built with React and
                    Three.js. Designed to blend smooth motion with technical depth, it
                    pairs momentum scrolling and typewriter animations with a dynamic 3D
                    particle background powered by React Three Fiber and custom
                    post-processing shaders. Every detail is tuned to keep the experience
                    responsive without sacrificing visual flair. Hosted on Firebase, this
                    site showcases my background, featured projects, and a direct way to
                    connect.
                  </p>
                </div>

                <ul className="project__tech-icons" aria-label="Technology stack">
                  {PORTFOLIO_TECH_ICONS.map(({ name, Icon }) => {
                    return (
                      <li key={name} title={name}>
                        <Icon role="img" aria-label={name} />
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
