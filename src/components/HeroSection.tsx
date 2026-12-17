import {
  ArrowDownRight,
  Download,
  MapPin,
  Database,
  CodeXml,
  Headset,
  BriefcaseBusiness,
} from 'lucide-react';
import { DataStack } from './DataStack';
import { GithubIcon, LinkedinIcon } from './Icons';
import { portfolioData } from '../data/portfolioData';

const metrics = [
  { icon: Database, value: '3+ anos', label: 'Oracle em Produção' },
  { icon: BriefcaseBusiness, value: '4+ anos', label: 'Trajetória em TI' },
  { icon: Headset, value: 'Service Desk', label: 'GLPI & N1/N2 Campo' },
  { icon: CodeXml, value: 'Full Stack', label: 'NestJS, React & Python' },
];
export function HeroSection({ onOpenResumeModal }: { onOpenResumeModal: () => void }) {
  const { personal } = portfolioData;
  return (
    <section id="inicio" className="wrap intro">
      <div className="opening">
        <div className="lead">
          <p className="availability">
            <span />
            Disponível para Oportunidades · Rio de Janeiro &amp; Remoto
          </p>
          <p className="hello">Olá, meu nome é</p>
          <h1>
            {personal.name}
            <span>.</span>
          </h1>
          <p className="role">
            <b>Analista de Banco de Dados &amp;</b> Desenvolvedor PL/SQL <span>|</span>{' '}
            <b>Suporte N1/N2</b>
          </p>
          <p className="summary">
            Profissional de TI com mais de{' '}
            <strong>
              3 anos de experiência prática em Oracle Database em ambiente corporativo de produção
            </strong>{' '}
            e trajetória profissional em{' '}
            <strong>Análise de Suporte N1/N2 e sustentação de sistemas</strong>. Experiência em
            atendimentos presenciais e remotos, utilizando ferramentas como AnyDesk e TeamViewer,
            solucionando problemas de hardware, software e redes de computadores. Vivência com GLPI
            para abertura, registro e acompanhamento de chamados por e-mail e telefone, incluindo
            classificação de complexidade e definição de níveis de prioridade. Especialista em
            resolução de problemas, integrando conhecimentos em bancos de dados relacionais, rotinas
            PL/SQL, automação com Python e inteligência artificial aplicada ao desenvolvimento de
            software.
          </p>
          <div className="actions">
            <a className="btn primary" href="#projetos">
              Conhecer Projetos <ArrowDownRight />
            </a>
            <button className="btn" onClick={onOpenResumeModal}>
              <Download /> Currículo Profissional
            </button>
          </div>
          <div className="social">
            <a href={personal.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon /> GitHub
            </a>
            <i aria-hidden="true">•</i>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon /> LinkedIn
            </a>
            <span>
              <MapPin /> Rio de Janeiro, RJ
            </span>
          </div>
        </div>
        <DataStack />
      </div>
      <p className="metrics-caption">Métricas Validadas em Produção:</p>
      <dl className="stats">
        {metrics.map(({ icon: Icon, label, value }) => (
          <div key={value}>
            <dt>
              <Icon />
              {value}
            </dt>
            <dd>{label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
