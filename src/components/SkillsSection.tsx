import { portfolioData } from '../data/portfolioData';
import { tilt } from '../motion';
import { Heading } from './Editorial';
export function SkillsSection() {
  return (
    <section id="skills" className="wrap chapter">
      <Heading index="05 // COMPETÊNCIAS TÉCNICAS" title="Tecnologias, Ferramentas & Ecossistema">
        Habilidades práticas estruturadas por camadas funcionais. Os itens com destaque indicam
        forte vivência em produção e entregas corporativas reais.
      </Heading>
      {portfolioData.skillCategories.map((category) => (
        <div className="skillset" {...tilt} key={category.title}>
          <div>
            <h3>{category.title}</h3>
            <p>{category.skills.length} competências mapeadas</p>
            <small>Validadas em projetos e rotinas profissionais</small>
          </div>
          <ul>
            {category.skills.map((s) => (
              <li key={s.name}>{s.isTop ? <strong>{s.name}</strong> : s.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
