import { BRAND } from '../data/brand';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { LIMITS, PROJECT_TYPES, sendEnquiry, validate, type Enquiry, type FieldErrors, type SendResult } from '../lib/enquiry';
import { site } from '../data/site';
import { WhatsAppLink } from './ui';

const FIELD_ORDER = ['fullName', 'email', 'phone', 'projectType', 'location', 'budget', 'message', 'consent'] as const;

const contact = `Please call ${site.phone.display} or write to ${site.email}.`;
const PROBLEMS: Record<Exclude<SendResult, 'sent'>, string> = {
  'not-configured': `Our enquiry form is not available right now. ${contact}`,
  suspicious: `We could not accept this submission. Please wait a moment and try again. ${contact}`,
  'too-many': `Too many enquiries were sent from your connection. Please try again in an hour. ${contact}`,
  rejected: `We could not send your enquiry. Your details are still in the form, so please try again. ${contact}`,
  unreachable: `We could not confirm that your enquiry was sent. Please check your connection and try again. ${contact}`,
};

type State = { kind: 'idle' | 'sending' } | { kind: 'sent' } | { kind: 'failed'; message: string };

export function ContactForm() {
  const [state, setState] = useState<State>({ kind: 'idle' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const opened = useRef(0);
  useEffect(() => { opened.current = performance.now(); }, []);
  useEffect(() => { if (state.kind === 'sent') result.current?.focus(); }, [state.kind]);

  const read = (): Enquiry => {
    const data = new FormData(form.current!);
    const text = (k: string) => String(data.get(k) ?? '');
    return { fullName: text('fullName'), email: text('email'), phone: text('phone'), projectType: text('projectType'), location: text('location'), budget: text('budget'), message: text('message'), consent: data.has('consent'), website: text('website'), elapsedMs: Math.round(performance.now() - opened.current) };
  };
  const showErrors = (found: FieldErrors) => {
    setErrors(found);
    const first = FIELD_ORDER.find((k) => found[k]);
    if (first) form.current!.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };
  const recheck = (name: keyof Enquiry) => { if (errors[name]) setErrors((old) => ({ ...old, [name]: validate(read())[name] })); };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (busy.current) return;
    const values = read();
    const found = validate(values);
    showErrors(found);
    if (Object.keys(found).length) return;
    busy.current = true;
    setState({ kind: 'sending' });
    const outcome = await sendEnquiry(values, site.web3formsKey, BRAND);
    busy.current = false;
    setState(outcome === 'sent' ? { kind: 'sent' } : { kind: 'failed', message: PROBLEMS[outcome] });
  };

  if (state.kind === 'sent') return (
    <div ref={result} tabIndex={-1} role="status" className="fade-up border-t border-burgundy pt-8 outline-none">
      <h2 className="text-heading">Enquiry sent</h2>
      <p className="mt-5 max-w-lg text-lg text-umber">Thank you. Your enquiry has reached our studio. We will reply using the details you gave us.</p>
      <button type="button" className="link mt-6" onClick={() => { opened.current = performance.now(); setErrors({}); setState({ kind: 'idle' }); }}>Send another enquiry</button>
    </div>
  );

  const field = (name: keyof Enquiry, label: string, control: (props: object) => ReactNode, options: { optional?: boolean; wide?: boolean } = {}) => (
    <div className={options.wide ? 'md:col-span-2' : ''}>
      <label htmlFor={name} className="font-medium">{label}{options.optional && <span className="font-normal text-umber"> (optional)</span>}</label>
      {control({ id: name, name, className: 'field', onChange: () => recheck(name), 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${name}-error` : undefined, 'aria-required': !options.optional })}
      {errors[name] && <p id={`${name}-error`} className="mt-2 text-sm text-[#a3212f]">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-10 gap-y-8 md:grid-cols-2" aria-label="Project enquiry">
      {field('fullName', 'Full Name', (p) => <input {...p} type="text" autoComplete="name" maxLength={LIMITS.fullName} />)}
      {field('email', 'Email Address', (p) => <input {...p} type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} />)}
      {field('phone', 'Phone Number', (p) => <input {...p} type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} />)}
      {field('projectType', 'Project Type', (p) => <select {...p} defaultValue=""><option value="" disabled>Select a project type</option>{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>)}
      {field('location', 'Location', (p) => <input {...p} type="text" autoComplete="address-level2" maxLength={LIMITS.location} />, { optional: true })}
      {field('budget', 'Estimated Budget', (p) => <input {...p} type="text" maxLength={LIMITS.budget} />, { optional: true })}
      {field('message', 'Project Requirements', (p) => <textarea {...p} rows={5} maxLength={LIMITS.message} />, { wide: true })}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <div className="md:col-span-2">
        <label className="flex cursor-pointer items-start gap-4 py-2">
          <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-burgundy" onChange={() => recheck('consent')} aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} aria-required />
          <span>I have read the <Link to="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link> and agree to {BRAND} using these details to reply to my enquiry.</span>
        </label>
        {errors.consent && <p id="consent-error" className="mt-1 text-sm text-[#a3212f]">{errors.consent}</p>}
      </div>
      <div className="md:col-span-2" aria-live="assertive">
        {state.kind === 'failed' && <div className="mb-6 border-l-2 border-[#a3212f] bg-linen px-5 py-4"><p>{state.message}</p><WhatsAppLink>Message us on WhatsApp instead</WhatsAppLink></div>}
      </div>
      <div className="md:col-span-2"><button type="submit" disabled={state.kind === 'sending'} className="btn btn-solid w-full disabled:cursor-wait disabled:opacity-80 sm:w-auto sm:min-w-56">{state.kind === 'sending' ? 'Sending your enquiry...' : 'Send Enquiry'}</button></div>
    </form>
  );
}
