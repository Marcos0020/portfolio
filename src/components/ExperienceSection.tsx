import { portfolioData } from '../data/portfolioData';
import { Heading, Disclosure, Keywords } from './Editorial';
export function ExperienceSection() {
  return (
    <section id="experiencia" className="wrap chapter">
      <Heading
        index="02 // EXPERIÊNCIA PROFISSIONAL"
        title="Trajetória Comprovada em Produção e Suporte"
      >
        Duas passagens formais que se complementam: o desenvolvimento e sustentação com Oracle
        Database na Inside Technology e o suporte corporativo de campo e Service Desk na DPRJ.
      </Heading>
      {portfolioData.experiences.map((exp) => (
        <article key={exp.company} className="job">
          <div className="date">
            <p>
              {exp.period} ({exp.duration})
            </p>
            <span>{exp.employmentType}</span>
            <span>{exp.location}</span>
          </div>
          <div>
            <h3>{exp.role}</h3>
            <p className="company">{exp.company}</p>
            <p>{exp.summary}</p>
            <Disclosure title="Responsabilidades e Entregas Técnicas:">
              <ul className="bullets">
                {exp.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Disclosure>
            <h4 className="mini">Competências:</h4>
            <Keywords items={exp.skills} />
          </div>
        </article>
      ))}
    </section>
  );
}
