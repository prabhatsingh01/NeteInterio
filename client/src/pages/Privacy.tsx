import { PageIntro } from '../components/sections';
import { site } from '../data/site';

const sections: [string, string[]][] = [
  ['What we collect', ['When you send the enquiry form we receive your name, email address, phone number and project type, your message, and your location and budget if you choose to give them.', 'The form service we use, Web3Forms, may also record your IP address, browser type, the time you sent the form and the page you sent it from.']],
  ['Why we collect it', ['We use these details to read your enquiry, reply to you, and discuss and plan your project. We rely on the consent you give when you submit the form.']],
  ['How it is handled', ['The form is sent through Web3Forms, which emails your enquiry to our studio and stores a copy on servers in the United States. By default Web3Forms deletes stored enquiries after three years. This website keeps no database of its own.', 'We do not sell your details.']],
  ['Cookies and analytics', ['This website does not set advertising or analytics cookies.']],
  ['WhatsApp, Instagram and Facebook', ['Links to these services open their own websites or apps. Anything you share there is covered by their privacy policies.']],
  ['Your choices', [`You can ask us to show, correct or delete the details you sent, or withdraw your consent, by writing to ${site.email} or calling ${site.phone.display}.`]],
];

export default function Privacy() {
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]} lines={['Privacy Policy']}><p>Last updated 22 December 2026</p></PageIntro>
      <div className="shell pb-24 md:pb-40">
        {sections.map(([title, body]) => (
          <section key={title} className="grid gap-x-16 gap-y-3 border-t border-line py-9 lg:grid-cols-12"><h2 className="font-label text-2xl leading-tight tracking-normal lg:col-span-4">{title}</h2><div className="max-w-2xl space-y-4 text-umber lg:col-span-8">{body.map((p) => <p key={p}>{p}</p>)}</div></section>
        ))}
      </div>
    </>
  );
}
