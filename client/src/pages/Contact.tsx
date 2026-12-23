import { ContactForm } from '../components/ContactForm';
import { Picture } from '../components/Picture';
import { PageIntro } from '../components/sections';
import { Reveal, WhatsAppLink } from '../components/ui';
import { site } from '../data/site';

export default function Contact() {
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} lines={['Every project begins', 'with a conversation']}><p>Tell us about your space, and we'll tell you what's possible.</p></PageIntro>
      <section className="shell grid gap-x-20 gap-y-16 pb-24 md:pb-36 lg:grid-cols-12" aria-label="Contact the studio">
        <div className="relative overflow-x-clip lg:col-span-7"><ContactForm /></div>
        <aside className="lg:col-span-5" aria-label="Contact details">
          <address className="not-italic">
            <h2 className="font-label text-2xl tracking-normal">Direct inquiries</h2>
            <p className="mt-4"><a href={site.phone.href} className="link font-label text-3xl font-normal">{site.phone.display}</a></p>
            <p className="mt-1"><a href={`mailto:${site.email}`} className="link break-all">{site.email}</a></p>
            <p className="mt-1"><WhatsAppLink>Message us on WhatsApp</WhatsAppLink></p>
            <dl className="mt-10">
              {[['Studio', site.location], ['Hours', `${site.hours}. ${site.hoursNote}.`], ['Consultations', 'Private on-site consultations and turnkey architectural project management available by appointment.']].map(([k, v]) => <div key={k} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[8rem_1fr]"><dt className="text-umber">{k}</dt><dd>{v}</dd></div>)}
              <div className="grid gap-1 border-y border-line py-5 sm:grid-cols-[8rem_1fr]"><dt className="text-umber">Follow</dt><dd className="flex gap-6"><a className="underline underline-offset-4" href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a className="underline underline-offset-4" href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></dd></div>
            </dl>
          </address>
          <Reveal kind="gable" className="mt-12"><div className="aspect-[4/3]"><Picture name="hero" alt="Living room with a cream sectional sofa and round marble table" sizes="(min-width: 1024px) 36vw, 92vw" /></div></Reveal>
        </aside>
      </section>
    </>
  );
}
