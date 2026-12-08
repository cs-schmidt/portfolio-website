import * as icons from 'react-icons/si';
import { FaCircleInfo } from 'react-icons/fa6';
import headshot from '../../assets/images/headshot.png';
import './styles.scss';

const SKILL_ICONS = [
  icons.SiHtml5,
  icons.SiCss,
  icons.SiJavascript,
  icons.SiTypescript,
  icons.SiNodedotjs,
  icons.SiPython,
  icons.SiLit,
  icons.SiReactrouter,
  icons.SiRedux,
  icons.SiBootstrap,
  icons.SiFigma,
  icons.SiExpress,
  icons.SiFirebase,
  icons.SiVercel,
  icons.SiMysql,
  icons.SiMongodb,
  icons.SiJest,
  icons.SiWebpack,
  icons.SiGithubactions,
  icons.SiGit,
  icons.SiLinux,
  icons.SiJupyter,
  icons.SiPandas
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__content">
        <h2 className="about__heading">
          <FaCircleInfo className="about__heading-icon" size={24} />
          <span className="about__heading-text">
            <span className="accent">About</span> Me
          </span>
        </h2>
        <div className="about__body">
          <section className="about__summary">
            <p>
              I&apos;m <span className="accent">Ethan Schmidt</span>, a Web Developer in
              Calgary, Alberta focused on building full-stack applications with modern web
              technologies. Rather than relying on a single rigid stack, I choose the
              right tools for the job—spanning front-end frameworks, relational and NoSQL
              databases, and back-end services.
            </p>
            <p>
              I love turning complex ideas into smooth, memorable user experiences. When
              I&apos;m not shipping features, you can find me tinkering with Python,
              testing out new developer tools, and building side projects.
            </p>
          </section>
          <img className="about__headshot" src={headshot} alt="Headshot" />
          <section className="about__education">
            <h3 className="about__education-heading">
              <span className="accent">Edu</span>cation
            </h3>
            <section className="about__degree">
              <p className="about__degree-institution">University of Calgary</p>
              <p className="about__degree-location">Calgary, AB</p>
              <p className="about__degree-credential">BSc. Mathematics</p>
              <p className="about__degree-date-range">
                <time>Sept. 2016</time>&ndash;<time>May 2021</time>
              </p>
            </section>
          </section>
          <section className="about__skills">
            <h3 className="about__skills-heading">
              <span className="accent">Ski</span>lls
            </h3>
            <ul className="about__skill-icons">
              {SKILL_ICONS.map((Icon) => (
                <li key={Icon.name}>
                  <Icon size={32} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
