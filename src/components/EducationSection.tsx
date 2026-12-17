import { portfolioData } from '../data/portfolioData';
import { Heading } from './Editorial';
export function EducationSection() {
  const { education } = portfolioData;
  return (
    <section id="formacao" className="wrap chapter">
      <Heading index="06 // FORMAÇÃO & APRENDIZADO" title="Educação Superior & Capacitação Técnica">
        Graduação formal em tecnologia somada a constante aprofundamento em bancos de dados
        relacionais, linguagens de programação e inteligência artificial moderna.
      </Heading>
      <div className="education">
        <div>
          <h3>Formação Acadêmica Formal</h3>
          {education.academic.map((item) => (
            <div className="degree" key={item.course}>
              <p className="mini">
                {item.status} · {item.period}
              </p>
              <h4>{item.course}</h4>
              <strong>{item.institution}</strong>
              <p>Grau: {item.degree}</p>
              <p>{item.description}</p>
              <p>Ênfase em modelagem de dados, arquitetura e desenvolvimento</p>
            </div>
          ))}
        </div>
        <div>
          <h3>Cursos Técnicos &amp; Especializações</h3>
          {education.courses.map((course) => (
            <div className="course" key={course.title}>
              <div>
                <p>{course.category}</p>
                <h4>{course.title}</h4>
              </div>
              <div>
                <p>{course.issuer}</p>
                <small>Concluído</small>
              </div>
            </div>
          ))}
          <p className="note">
            Cursos complementares focados em capacitação contínua, cobrindo o ecossistema Oracle,
            SGBDs relacionais múltiplos, lógica de programação em Python e novas abordagens com
            agentes de IA.
          </p>
        </div>
      </div>
    </section>
  );
}
