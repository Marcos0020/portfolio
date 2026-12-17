import {
  ArrowDownRight,
  Download,
  MapPin,
  Database,
  CodeXml,
  Headset,
  BriefcaseBusiness,
} from 'lucide-react';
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
            <strong>Análise de Suporte N1/N2 e sustentação de sistemas</strong>.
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
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon /> LinkedIn
            </a>
            <span>
              <MapPin /> Rio de Janeiro, RJ
            </span>
          </div>
        </div>
        <figure className="illustration">
          <img src="/stack.svg" alt="" width="640" height="540" fetchPriority="high" />
          <figcaption>
            <span>SYSTEM DOSSIER</span>
            <span>ONLINE / PROD</span>
          </figcaption>
        </figure>
      </div>
      <dl className="stats" aria-label="Métricas Validadas em Produção:">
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
