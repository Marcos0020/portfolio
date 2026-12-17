import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Heading, Filters, Disclosure } from './Editorial';
export function AISection() {
  const [category, select] = useState('Todos');
  const { aiTools } = portfolioData;
  const visible = aiTools.filter((tool) => category === 'Todos' || category === tool.category);
  return (
    <section className="wrap chapter" id="ia-tools">
      <Heading
        index="04 // ECOSSISTEMA MODERNO DE TI"
        title="Inteligência Artificial e Ferramentas que Utilizo"
      >
        Utilizo IA de forma pragmática e categorizada como acelerador de produtividade, revisão de
        código e prototipação de soluções tecnológicas em TI.
      </Heading>
      <p className="note">
        <strong>Organização Técnica e Responsabilidade:</strong> Nem toda ferramenta é um modelo de
        linguagem (LLM). Abaixo, as soluções estão estruturadas por suas naturezas funcionais —
        diferenciando assistentes de IA, ambientes de desenvolvimento inteligente (IDEs), protocolos
        de contexto (MCP) e plataformas de publicação contínua.
      </p>
      <Filters
        values={aiTools.map((t) => t.category)}
        selected={category}
        choose={select}
        label="Filtrar ferramentas"
      />
      <p role="status" className="sr-only">
        Ferramentas encontradas — {visible.length}
      </p>
      {visible.map((t) => (
        <Disclosure
          key={t.name}
          title={
            <span className="tool">
              <b>{t.name}</b>
              <span>{t.category}</span>
            </span>
          }
        >
          <div className="tool-info">
            <p>
              <strong>{t.provider}</strong> · {t.description}
            </p>
            <p>
              <strong>Como Utilizo na Prática:</strong> {t.howIUse}
            </p>
          </div>
        </Disclosure>
      ))}
    </section>
  );
}
