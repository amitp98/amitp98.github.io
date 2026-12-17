import GitHubIcon from '@material-ui/icons/GitHub'
import LinkedInIcon from '@material-ui/icons/LinkedIn'
import ArrowDownwardIcon from '@material-ui/icons/ArrowDownward'
import { about } from '../../portfolio'
import './About.css'

const TypedText = ({ text, delay = 0, interval }) => (
  <>
    <span className='about__spoken'>{text}</span>
    <span aria-hidden='true'>
      {Array.from(text, (character, index) => (
        <span
          key={index}
          className='about__character'
          style={{ animationDelay: `${delay + index * interval}ms` }}
        >
          {character}
        </span>
      ))}
    </span>
  </>
)

const About = () => {
  const { name, role, description, resume, social } = about
  const nameDelay = 770
  const nameInterval = 30
  const revealDelay = name ? nameDelay + Array.from(name).length * nameInterval + 60 : 500

  return (
    <div className='about center' style={{ '--intro-reveal-delay': `${revealDelay}ms` }}>
      <div className='about__prompt' aria-hidden='true'>
        <span>$</span>
        <span className='about__command'>
          <TypedText text='whoami' delay={100} interval={65} />
        </span>
      </div>
      {name && (
        <h1 className='about__greeting'>
          <TypedText text='Hi, I am ' delay={500} interval={30} />
          <span className='about__name'>
            <TypedText text={`${name}.`} delay={nameDelay} interval={nameInterval} />
          </span>
        </h1>
      )}

      {role && <h2 className='about__role animate__animated animate__fadeInUp'>A {role}.</h2>}
      <h3 className='about__role animate__animated animate__fadeInUp animate__delay-600ms'>
        Welcome to my website!
      </h3>

      <p className='about__desc animate__animated animate__fadeIn animate__delay-1s'>{description && description}</p>

      <div className='about__contact center  animate__animated animate__fadeIn animate__delay-1s'>
        {social && (
          <>
            {social.github && (
              <a
                href={social.github}
                target='_blank'
                rel='noopener noreferrer'
                className='btn-rounded-white about__github'
              >
                <GitHubIcon fontSize='small' />
                GitHub
              </a>
            )}

            {social.linkedin && (
              <a
                href={social.linkedin}
                aria-label='linkedin'
                className='link link--icon'
              >
                <LinkedInIcon />
              </a>
            )}
          </>
        )}
      </div>
      <div className='about__contact center animate__animated animate__fadeIn animate__delay-1s'>
        {resume && (
          /*
          <a href={resume}>
            <span type='button' className='btn btn--outline'>
              Resume
            </span>
          </a>
          */
         <a href={resume}>
            <span type='button' className='btn-rounded-white'>
              Resume
            </span>
          </a>
        )}
      </div>
      <div className='arrow center animate__animated animate__fadeIn animate__delay-1s'>
        <a href='#skills' aria-label='View skills'>
          <ArrowDownwardIcon fontSize='large' />
        </a>
    </div>
    </div>
  )
}

export default About
