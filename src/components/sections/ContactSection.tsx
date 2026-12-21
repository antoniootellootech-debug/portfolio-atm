import { useState } from 'react';
import { Check, Copy, ExternalLink, KeyRound, Mail, Send } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { RevealMask } from '@/components/motion/RevealMask';

interface ContactSectionProps {
  fxFull: boolean;
  onCopyEmail: () => void;
  emailCopied: boolean;
  onOpenTerminal: () => void;
}

const CONTACT_ENDPOINT = import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? '';

/**
 * Contacto y footer editorial sobre papel cálido (#F2F0EA) con botón ticket perforado.
 */
export function ContactSection({
  fxFull,
  onCopyEmail,
  emailCopied,
  onOpenTerminal,
}: ContactSectionProps) {
  const { identity } = PORTFOLIO;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'error'>('idle');
  const [pgpCopied, setPgpCopied] = useState(false);

  const handleCopyPgp = async () => {
    try {
      await navigator.clipboard.writeText(identity.pgpFingerprint);
      setPgpCopied(true);
      window.setTimeout(() => setPgpCopied(false), 2000);
    } catch {
      // Portapapeles no disponible
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`[Portfolio] Contacto de ${name.trim()}`);
      const body = encodeURIComponent(
        `Nombre: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      );
      window.location.href = `mailto:${identity.email}?subject=${subject}&body=${body}`;
      setState('fallback');
      return;
    }

    setState('sending');
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      if (!res.ok) throw new Error('HTTP error');
      setState('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setState('error');
    }
  };

  return (
    <section
      id="contacto"
      className="relative bg-paper pt-24 pb-12 text-paper-ink md:pt-32"
    >
      <div className="shell-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <RevealMask enabled={fxFull} className="lg:col-span-6">
            <span className="section-eyebrow-paper">06 / Contacto</span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.06] tracking-[-0.03em] text-paper-ink md:text-6xl">
              Cuéntame qué necesitas montar o arreglar.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-paper-secondary md:text-base">
              Una web o embudo, un programa interno para clientes y facturación, automatizar correo
              y tareas con n8n, o revisar la seguridad de un sistema. Escríbeme directo.
            </p>

            {/* Botón ticket perforado para copiar email */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                enabled={fxFull}
                onClick={onCopyEmail}
                cursorLabel="COPIAR"
                className="ticket-btn bg-charcoal text-charcoal-ink hover:bg-[#222222]"
              >
                <span className="inline-flex items-center gap-2 px-4 py-3">
                  {emailCopied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{emailCopied ? 'Copiado' : 'Copiar'}</span>
                </span>
                <span className="ticket-seam" style={{ '--notch-bg': 'var(--paper)' } as React.CSSProperties} />
                <span className="px-4 py-3 normal-case tracking-normal text-[12px]">
                  {identity.email}
                </span>
              </MagneticButton>

              <a
                href={`mailto:${identity.email}`}
                className="inline-flex items-center gap-2 rounded-[6px] border border-paper-border bg-paper-elevated px-4 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-ink transition-colors hover:border-paper-ink/40"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Abrir cliente</span>
              </a>
            </div>

            {identity.pgpFingerprint ? (
              <div className="mt-6 rounded-[8px] border border-paper-border bg-[#FAF9F5] p-4 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-2 text-paper-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <KeyRound className="h-3.5 w-3.5 text-accent" />
                    PGP Fingerprint [EDITABLE]
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyPgp}
                    className="text-paper-ink underline hover:text-accent"
                  >
                    {pgpCopied ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
                <p className="mt-2 break-all text-[10.5px] text-paper-secondary">
                  {identity.pgpFingerprint}
                </p>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.08em] text-paper-secondary">
              <a
                href={identity.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-paper-ink"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={identity.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-paper-ink"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-paper-ink"
              >
                <span>Terminal (`)</span>
              </button>
            </div>
          </RevealMask>

          {/* Formulario estilo recibo */}
          <RevealMask enabled={fxFull} delay={0.1} className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-[10px] border border-paper-border bg-[#FAF9F5] p-6 md:p-8"
            >
              <div className="flex items-center justify-between border-b border-paper-border pb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper-ink-muted">
                <span>message.dispatch</span>
                <span className="inline-flex items-center gap-1.5 text-paper-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {CONTACT_ENDPOINT ? 'endpoint activo' : 'modo mailto:'}
                </span>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper-ink-muted"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre o equipo"
                  className="w-full rounded-[6px] border border-paper-border bg-paper px-3.5 py-2.5 text-sm text-paper-ink placeholder:text-paper-ink-muted/60 focus:border-charcoal focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper-ink-muted"
                >
                  Correo
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nombre@dominio.com"
                  className="w-full rounded-[6px] border border-paper-border bg-paper px-3.5 py-2.5 text-sm text-paper-ink placeholder:text-paper-ink-muted/60 focus:border-charcoal focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper-ink-muted"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Contexto breve, alcance o consulta técnica..."
                  className="w-full resize-none rounded-[6px] border border-paper-border bg-paper px-3.5 py-2.5 text-sm text-paper-ink placeholder:text-paper-ink-muted/60 focus:border-charcoal focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={state === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-[6px] bg-charcoal px-5 py-3 font-mono text-[11.5px] uppercase tracking-[0.08em] text-charcoal-ink transition-colors hover:bg-black disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>
                  {state === 'sending'
                    ? 'Enviando...'
                    : CONTACT_ENDPOINT
                      ? 'Enviar mensaje'
                      : 'Preparar correo (mailto)'}
                </span>
              </button>

              {state === 'sent' ? (
                <p className="font-mono text-xs text-paper-ink">
                  Mensaje enviado correctamente. Gracias por escribir.
                </p>
              ) : null}
              {state === 'fallback' ? (
                <p className="font-mono text-xs text-paper-secondary">
                  Se abrió tu cliente de correo con el borrador. Si no se abrió, copia{' '}
                  {identity.email}.
                </p>
              ) : null}
              {state === 'error' ? (
                <p className="font-mono text-xs text-accent">
                  No se pudo enviar al endpoint. Usa el botón de copiar correo como alternativa.
                </p>
              ) : null}
            </form>
          </RevealMask>
        </div>

        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-paper-border pt-6 font-mono text-[10.5px] uppercase tracking-[0.1em] text-paper-ink-muted">
          <span>
            © {new Date().getFullYear()} {identity.fullName} ({identity.initials})
          </span>
          <span>{identity.location}</span>
        </footer>
      </div>
    </section>
  );
}
