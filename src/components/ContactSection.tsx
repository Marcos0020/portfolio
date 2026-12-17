import React, { useState, useRef } from 'react';
import { Heading } from './Editorial';
import emailjs from '@emailjs/browser';
import { Send, FileText, Check, Copy, Loader2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from './Icons';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_rrfebdr';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_zidoxl8';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '3VlQqyA9LbqUth3_9';

const RATE_LIMIT_SECONDS = 45;
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

// Sanitização básica contra injeções de tags e caracteres de controle
const sanitizeInput = (val: string): string => {
  return val.replace(/\0/g, '').replace(/[<>]/g, '').trim();
};

interface ContactSectionProps {
  onOpenResumeModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal }) => {
  const { personal } = portfolioData;
  const formRef = useRef<HTMLFormElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '', // Campo armadilha para bots
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const [copyError, setCopyError] = useState(false);
  const handleCopy = async (text: string, type: 'email' | 'phone') => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      setCopyError(true);
      return;
    }
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError('');

    // 1. Defesa Anti-Bot (Honeypot Triggered)
    if (formState.honeypot.trim() !== '') {
      setIsSending(true);
      setTimeout(() => {
        setIsSending(false);
        setFormSubmitted(true);
      }, 600);
      return;
    }

    // 2. Sanitização e Validação Estrita de Input
    const cleanName = sanitizeInput(formState.name);
    const cleanEmail = formState.email.trim();
    const cleanSubject = sanitizeInput(formState.subject);
    const cleanMessage = sanitizeInput(formState.message);

    if (cleanName.length < 2) {
      setSendError('Por favor, informe seu nome com pelo menos 2 caracteres.');
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setSendError('Por favor, insira um endereço de e-mail válido.');
      return;
    }

    if (cleanMessage.length < 5) {
      setSendError('A mensagem deve conter pelo menos 5 caracteres.');
      return;
    }

    // 3. Rate Limiting Client-Side (Cooldown de 45s)
    const now = Date.now();
    const lastSent = localStorage.getItem('last_contact_sent_at');
    if (lastSent) {
      const elapsedSeconds = Math.floor((now - parseInt(lastSent, 10)) / 1000);
      if (elapsedSeconds < RATE_LIMIT_SECONDS) {
        const remaining = RATE_LIMIT_SECONDS - elapsedSeconds;
        setSendError(`Aguarde ${remaining}s antes de enviar uma nova mensagem.`);
        return;
      }
    }

    setIsSending(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject || 'Oportunidade Profissional',
          message: cleanMessage,
        },
        EMAILJS_PUBLIC_KEY,
      );

      // Registra timestamp do envio bem-sucedido
      localStorage.setItem('last_contact_sent_at', String(Date.now()));

      setFormSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '', honeypot: '' });
    } catch (err) {
      console.error('[EmailJS] Erro ao enviar:', err);
      setSendError('Falha ao enviar. Tente novamente ou use o e-mail direto.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contato" className="wrap chapter">
      <Heading index="07 // CANAIS DE CONTATO" title="Vamos Conversar sobre Novas Oportunidades?">
        Aberto para vagas em Banco de Dados Oracle, Desenvolvimento SQL/PL-SQL, Suporte N2 e
        Sustentação de Sistemas de TI. Resposta rápida via e-mail ou WhatsApp.
      </Heading>
      <div className="contact">
        <div className="channels">
          <div>
            <div>
              <p>E-mail Profissional</p>
              <a href={'mailto:' + personal.email}>{personal.email}</a>
            </div>
            <button onClick={() => handleCopy(personal.email, 'email')} title="Copiar E-mail">
              {copiedEmail ? <Check /> : <Copy />}
            </button>
          </div>
          <div>
            <div>
              <p>Telefone &amp; WhatsApp</p>
              {personal.phone}
            </div>
            <button onClick={() => handleCopy(personal.phone, 'phone')} title="Copiar Número">
              {copiedPhone ? <Check /> : <Copy />}
            </button>
            <a
              className="external"
              href={`https://wa.me/${personal.phoneClean}?text=Ol%C3%A1%20Marcos,%20encontrei%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar
            </a>
          </div>
          <p role="status">
            {copyError
              ? 'Selecione o texto para copiar.'
              : copiedEmail
                ? 'E-mail copiado'
                : copiedPhone
                  ? 'Número copiado'
                  : ''}
          </p>
          <div>
            <p>Rede Profissional</p>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon /> LinkedIn →
            </a>
          </div>
          <div>
            <p>Repositórios</p>
            <a href={personal.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon /> GitHub →
            </a>
          </div>
          <div>
            <p>{personal.location}</p>
            <button onClick={onOpenResumeModal}>
              <FileText /> Currículo
            </button>
          </div>
        </div>
        <div>
          <h3>Enviar Mensagem Direta</h3>
          {formSubmitted ? (
            <div role="status" className="success">
              <div>
                <Check className="w-5 h-5" />
              </div>
              <h4>Mensagem Enviada!</h4>
              <p>Sua mensagem chegou direto ao meu e-mail. Responderei em breve!</p>
              <button onClick={() => setFormSubmitted(false)}>Enviar outra mensagem</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field (invisível para humanos, armadilha para bots) */}
              <div
                className="opacity-0 pointer-events-none absolute -left-[9999px] -top-[9999px] h-0 w-0 overflow-hidden"
                aria-hidden="true"
                tabIndex={-1}
              >
                <label htmlFor="hp_company_website">
                  Não preencha este campo se você for humano:
                </label>
                <input
                  id="hp_company_website"
                  type="text"
                  name="hp_company_website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.honeypot}
                  onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name">Seu Nome ou Empresa *</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    id="contact-name"
                    autoComplete="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Ex: Ana Silva / Tech Recruiter"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email">Seu E-mail *</label>
                  <input
                    type="email"
                    required
                    maxLength={120}
                    id="contact-email"
                    autoComplete="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="seu.email@empresa.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject">Assunto da Mensagem</label>
                <input
                  type="text"
                  maxLength={150}
                  id="contact-subject"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  placeholder="Ex: Oportunidade para Analista de Banco de Dados"
                />
              </div>

              <div>
                <label htmlFor="contact-message">Mensagem *</label>
                <textarea
                  rows={4}
                  required
                  maxLength={2500}
                  id="contact-message"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Descreva a vaga ou projeto que gostaria de conversar comigo..."
                ></textarea>
              </div>

              {sendError && <p role="alert">{sendError}</p>}

              <button type="submit" className="btn primary" disabled={isSending}>
                {isSending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Enviando...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Disparar Mensagem de Contato</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
