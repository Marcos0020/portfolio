import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const { personal } = portfolioData;

  const scrollToTop = () => {
    document.querySelector<HTMLAnchorElement>('.brand')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  };

  return (
    <footer>
      <div className="wrap">
        <div>
          <div>
            <div>
              <img src="/ms.svg" alt="" width="44" height="24" />
            </div>
            <div>
              <span>Marcos Sousa</span>
              <p>Banco de Dados Oracle · SQL & PL/SQL · Suporte N2 · Automação</p>
            </div>
          </div>

          <div>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"

              title="GitHub"
            >
              <GithubIcon />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"

              title="LinkedIn"
            >
              <LinkedinIcon />
            </a>
            <a
              href={`mailto:${personal.email}`}

              title="E-mail"
            >
              <Mail />
            </a>
            <button
              onClick={scrollToTop}

              title="Voltar ao Topo"
            >
              <ArrowUp /> Topo
            </button>
          </div>
        </div>

        <div>
          <p>© 2026 Marcos Sousa. Todos os direitos reservados.</p>
          <p>Desenvolvido com React, TypeScript & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};
