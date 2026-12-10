import {
  SiHtml5,
  SiCss,
  SiSass,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiLit,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiBootstrap,
  SiMaterialdesign,
  SiFigma,
  SiExpress,
  SiFirebase,
  SiVercel,
  SiMysql,
  SiMongodb,
  SiMongoose,
  SiJest,
  SiWebpack,
  SiEsbuild,
  SiGithubactions,
  SiGit,
  SiLinux,
  SiJupyter,
  SiPandas,
  SiScipy
} from 'react-icons/si';
import { FaCircleInfo } from 'react-icons/fa6';
import headshot from './headshot.png';
import './styles.scss';

const SKILLS = [
  { name: 'HTML5', Icon: SiHtml5 },
  { name: 'CSS', Icon: SiCss },
  { name: 'SASS', Icon: SiSass },
  { name: 'JavaScript', Icon: SiJavascript },
  { name: 'TypeScript', Icon: SiTypescript },
  { name: 'Node.js', Icon: SiNodedotjs },
  { name: 'Python', Icon: SiPython },
  { name: 'Lit', Icon: SiLit },
  { name: 'React', Icon: SiReact },
  { name: 'React Router', Icon: SiReactrouter },
  { name: 'Redux', Icon: SiRedux },
  { name: 'Bootstrap', Icon: SiBootstrap },
  { name: 'Material Design', Icon: SiMaterialdesign },
  { name: 'Figma', Icon: SiFigma },
  { name: 'Express', Icon: SiExpress },
  { name: 'Firebase', Icon: SiFirebase },
  { name: 'Vercel', Icon: SiVercel },
  { name: 'MySQL', Icon: SiMysql },
  { name: 'MongoDB', Icon: SiMongodb },
  { name: 'Mongoose', Icon: SiMongoose },
  { name: 'Jest', Icon: SiJest },
  { name: 'Webpack', Icon: SiWebpack },
  { name: 'esbuild', Icon: SiEsbuild },
  { name: 'GitHub Actions', Icon: SiGithubactions },
  { name: 'Git', Icon: SiGit },
  { name: 'Linux', Icon: SiLinux },
  { name: 'Jupyter', Icon: SiJupyter },
  { name: 'pandas', Icon: SiPandas },
  { name: 'SciPy', Icon: SiScipy }
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__content">
        <h2 className="about__heading">
          <FaCircleInfo className="about__heading-icon" aria-hidden="true" />
          <span className="about__heading-text">
            <span className="accent">About</span> Me
          </span>
        </h2>

        <div className="about__body">
          <div className="about__summary">
            <p>
              I&apos;m <span className="accent">Ethan Schmidt</span>, a Full-Stack Web
              Developer based in Calgary, Alberta. Rather than relying on a single rigid
              stack, I choose the right tool for the job—building across React, Node.js,
              and both SQL and NoSQL databases to ship reliable, scalable applications.
            </p>
            <p>
              I love turning complex ideas into smooth, intuitive user experiences. When
              I&apos;m not pushing code to production, you can find me tinkering with
              Python, testing new developer tools, and building side projects I&apos;m
              passionate about.
            </p>
          </div>

          <img
            className="about__headshot"
            src={headshot}
            alt="Headshot of Ethan Schmidt"
          />

          <div className="about__education">
            <h3 className="about__education-heading">
              <span className="accent">Edu</span>cation
            </h3>
            <div className="about__degree">
              <p className="about__degree-institution">University of Calgary</p>
              <p className="about__degree-location">Calgary, AB</p>
              <p className="about__degree-credential">BSc. Mathematics</p>
              <p className="about__degree-date-range">
                <time dateTime="2016-09">Sept. 2016</time>&ndash;
                <time dateTime="2021-05">May 2021</time>
              </p>
            </div>
          </div>

          <div className="about__skills">
            <h3 className="about__skills-heading">
              <span className="accent">Ski</span>lls
            </h3>
            <ul className="about__skill-icons">
              {SKILLS.map(({ name, Icon }) => (
                <li key={name} title={name}>
                  <Icon role="img" aria-label={name} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
