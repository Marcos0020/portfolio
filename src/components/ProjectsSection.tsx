import { tilt } from '../motion';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { Heading, Disclosure, Filters, Keywords } from './Editorial';

export function ProjectsSection() {
  const [category, select] = useState('Todos');
  const { projects } = portfolioData;
  const visible = projects.filter((p) => category === 'Todos' || category === p.category);
  return (
    <section id="projetos" className="wrap chapter">
      <Heading
        index="03 // PROJETOS & ENGENHARIA DE SOFTWARE"
        title="Projetos Tecnológicos Independentes"
      >
        Soluções autorais desenvolvidas para resolver desafios reais de automação corporativa,
        integração de sistemas e sustentação de banco de dados. Códigos abertos no GitHub.
      </Heading>
      <Filters
        values={projects.map((p) => p.category)}
        selected={category}
        choose={select}
        label="Filtrar projetos"
      />
      <p role="status" className="sr-only">
        Projetos encontrados — {visible.length}
      </p>
      {visible.map((p) => {
        const number = projects.indexOf(p) + 1;
        return (
          <article key={p.githubUrl} className="project">
            <div>
              <div className="artboard" {...tilt}>
                <div className="project-cover">
                  <img
                    src={'/project-' + number + '.svg'}
                    width="420"
                    height="260"
                    alt=""
                    loading="lazy"
                  />
                  <span>
                    0{number} / {p.category}
                  </span>
                </div>
              </div>
              <Keywords items={p.technologies} />
            </div>
            <div>
              <p className="mini">{p.highlightBadge}</p>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p className="solution">
                <strong>Problema que Resolve:</strong> {p.problemSolved}
              </p>
              <Disclosure title="Funcionalidades Implementadas:">
                <ul className="bullets">
                  {p.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </Disclosure>
              <a
                className="external"
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={'Ver no GitHub — ' + p.title}
              >
                <GithubIcon />
                Ver no GitHub <ArrowUpRight />
              </a>
            </div>
          </article>
        );
      })}
    </section>
  );
}
