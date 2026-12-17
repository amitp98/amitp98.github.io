import { skills } from '../../portfolio'
import './Skills.css'

const Skills = () => {
  if (!skills.length) return null

  return (
    <section className='section skills' id='skills'>
      <h2 className='section__title'>Skills</h2>
      {skills.map(({ name, items }) => (
        <div className='skills__group' key={name}>
          <h3>{name}</h3>
          <ul className='skills__list'>
            {items.map(([label, icon, logo]) => (
              <li className='skills__list-item' key={label}>
                {logo ? (
                  <img className='skills__logo' src={`./static/skills/${logo}.svg`} alt='' width='22' height='22' />
                ) : (
                  <span className='skills__icon' aria-hidden='true'>{icon}</span>
                )}
                {label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Skills
