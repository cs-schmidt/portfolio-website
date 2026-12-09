import Typewriter from 'typewriter-effect';
import './styles.scss';

const ROLES = ['Full-Stack Developer', 'Mathematical Thinker', 'Creative Web Builder'];

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Accessible heading for screen readers and crawlers */}
      <h1 className="sr-only">
        Ethan Schmidt — {ROLES[0]}, {ROLES[1]}, and {ROLES[2]}
      </h1>

      <div className="hero__tagline-wrapper">
        <Typewriter
          className="hero__tagline"
          aria-hidden="true"
          component="p"
          options={{
            delay: { min: 70, max: 90 },
            deleteSpeed: 10,
            parseHTML: true,
            mergeTextNodes: true
          }}
          onInit={(typewriter) => {
            typewriter
              .typeString('Hi, I\'m <span class="hero__name">Ethan</span>.')
              .pauseFor(200)
              .typeString(" I'm a <br/>")
              .callFunction(cycleRoles)
              .start();

            function cycleRoles() {
              typewriter.changeDelay(70);

              ROLES.forEach((role) => {
                typewriter
                  .typeString(`<span class="hero__role">${role}</span>.`)
                  .pauseFor(1600)
                  .deleteChars(role.length + 1)
                  .callFunction(({ elements }) => {
                    elements.wrapper
                      .querySelectorAll('.hero__role:empty')
                      .forEach((el) => el.remove());
                  });
              });

              typewriter.callFunction(cycleRoles);
            }
          }}
        />
      </div>
    </section>
  );
}
