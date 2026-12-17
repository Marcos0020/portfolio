import { portfolioData } from '../data/portfolioData';
import { Heading, Disclosure, Keywords } from './Editorial';
const pillars = [
  {
    title: 'Desenvolvimento Oracle & Banco de Dados',
    description:
      'Mais de 3 anos de vivência em ambientes corporativos de produção: desenvolvimento PL/SQL, gestão de usuários, tablespaces, monitoramento de espaço, backup e recovery operacional e movimentação de dados com Oracle Data Pump.',
    badge: 'Produção & Missão Crítica',
    index: '01',
  },
  {
    title: 'Desenvolvimento SQL & PL/SQL',
    description:
      'Criação e manutenção de triggers, stored procedures e functions voltadas à automatização de regras de negócio corporativas e otimização de consultas (tuning) para redução de latência.',
    badge: 'Automação no Banco',
    index: '02',
  },
  {
    title: 'Service Desk N1/N2 & Infraestrutura',
    description:
      'Experiência em atendimentos presenciais e remotos, utilizando ferramentas como AnyDesk e TeamViewer, solucionando problemas de hardware, software e redes de computadores. Vivência com GLPI para abertura, registro e acompanhamento de chamados por e-mail e telefone, incluindo classificação de complexidade e definição de níveis de prioridade.',
    badge: 'Resolução de Incidentes',
    index: '03',
  },
  {
    title: 'Engenharia de Soluções & IA Aplicada',
    description:
      'Desenvolvimento de aplicações completas (NestJS, React, TypeScript e Python) e scripts de automação operacional, integrando ferramentas de ponta de IA generativa para acelerar entregas com alto padrão.',
    badge: 'Inovação Tecnológica',
    index: '04',
  },
];

export function AboutSection() {
  const { education, personal } = portfolioData;
  const degree = education.academic[0];
  return (
    <section className="wrap chapter" id="sobre">
      <Heading
        index="01 // SOBRE MIM & TRAJETÓRIA"
        title="Visão Sistêmica: Da Infraestrutura ao Núcleo de Dados"
      >
        Como minhas experiências práticas em suporte e banco de dados se conectam ao desenvolvimento
        moderno e à inteligência artificial para construir soluções de alto impacto.
      </Heading>
      <div className="about">
        <div className="prose-copy">
          <p>
            Sou graduado em <strong>Análise e Desenvolvimento de Sistemas</strong> pela Universidade
            Estácio de Sá (concluído em 2026), com atuação profissional centrada na sustentação de
            ambientes tecnológicos e desenvolvimento com banco de dados Oracle.
          </p>
          <p>
            Experiência em atendimentos presenciais e remotos, utilizando ferramentas como AnyDesk e
            TeamViewer, solucionando problemas de hardware, software e redes de computadores.
            Vivência com GLPI para abertura, registro e acompanhamento de chamados por e-mail e
            telefone, incluindo classificação de complexidade e definição de níveis de prioridade.
            Especialista em resolução de problemas, integrando conhecimentos em bancos de dados
            relacionais, rotinas PL/SQL, automação com Python e inteligência artificial aplicada ao
            desenvolvimento de software.
          </p>
          <Disclosure title="Minha trajetória">
            <p>
              Minha trajetória combina duas bases complementares: a atuação sólida como Analista de
              Banco de Dados na <strong>Inside Technology</strong>, gerenciando ambientes{' '}
              <strong>Oracle Database em produção</strong> por mais de 3 anos, e a trajetória
              profissional em{' '}
              <strong>
                Análise de Suporte N1/N2 e Service Desk na Defensoria Pública do Estado do Rio de
                Janeiro (DPRJ)
              </strong>
              . Nessa atuação, consolidei{' '}
              <strong>
                experiência em atendimentos presenciais e remotos, utilizando ferramentas como
                AnyDesk e TeamViewer, solucionando problemas de hardware, software e redes de
                computadores
              </strong>
              , somada a sólida{' '}
              <strong>
                vivência com GLPI para abertura, registro e acompanhamento de chamados por e-mail e
                telefone, incluindo classificação de complexidade e definição de níveis de
                prioridade
              </strong>
              .
            </p>
            <p>
              Esse histórico me concede um diferencial que poucos especialistas em banco possuem: a
              capacidade de entender a dor real do usuário final na ponta, rastrear o caminho do
              pacote pela rede e firewall, e solucionar gargalos complexos diretamente na procedure
              ou na consulta SQL dentro do banco de dados.
            </p>
          </Disclosure>
          <Keywords
            items={[
              'Oracle Database 19c',
              'SQL & PL/SQL (Procedures & Tuning)',
              'Suporte N2 & GLPI',
              'Automação Python & IA',
            ]}
          />
        </div>
        <aside>
          <blockquote>
            "Acredito na tecnologia como instrumento de eficiência operacional. Onde existe uma
            tarefa manual repetitiva ou um gargalo de lentidão, existe a oportunidade de desenhar
            uma automação em PL/SQL ou um script em Python para elevar o padrão da equipe."
          </blockquote>
          <p>
            <strong>Marcos Sousa</strong> · Rio de Janeiro, Brasil
          </p>
          <a className="external" href={personal.github} target="_blank" rel="noopener noreferrer">
            @Marcos0020 · GitHub
          </a>
          <p>Analista de Banco de Dados · Dev SQL/PL-SQL · Suporte N1/N2</p>
          <p>Formado em ADS (2026)</p>
          <a className="external" href="#experiencia">
            Ver carreira →
          </a>
        </aside>
      </div>
      <div className="about-details">
        <div>
          <Disclosure title="Formação Acadêmica">
            <strong>{degree.course}</strong>
            <p>
              {degree.institution} · {degree.period}
            </p>
            <p>{degree.description}</p>
          </Disclosure>
          <Disclosure title="Diferenciais que Entrego à Equipe">
            <ul>
              <li>
                <span>01</span>
                <span>
                  <strong>Prática real em produção:</strong> 3+ anos desenvolvendo Oracle sem receio
                  de lidar com bases corporativas críticas.
                </span>
              </li>
              <li>
                <span>02</span>
                <span>
                  <strong>Troubleshooting de ponta a ponta:</strong> Conhecimento prático de TNS,
                  Listener, portas e regras de Firewall de rede.
                </span>
              </li>
              <li>
                <span>03</span>
                <span>
                  <strong>Desenvolvedor e Analista de Banco de Dados:</strong> Capacidade de
                  escrever APIs em NestJS e scripts Python para criar ferramentas sob medida.
                </span>
              </li>
            </ul>
          </Disclosure>
        </div>
        <div>
          {pillars.map((p) => (
            <Disclosure
              key={p.index}
              title={
                <span>
                  <small>{p.index}</small> {p.title}
                </span>
              }
            >
              <p className="mini">{p.badge}</p>
              <p>{p.description}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
