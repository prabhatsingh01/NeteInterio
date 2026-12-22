import { ProcessTimeline } from '../components/ProcessTimeline';
import { ClosingCta, PageIntro } from '../components/sections';

export default function Process() {
  return (
    <>
      <PageIntro trail={[{ label: 'Home', to: '/' }, { label: 'Our Process' }]} lines={['A journey from', 'concept to creation']}><p>A structured, unhurried approach to creating spaces that endure.</p></PageIntro>
      <section className="shell pb-24 md:pb-40" aria-labelledby="stages"><h2 id="stages" className="sr-only">The four stages</h2><ProcessTimeline detailed /></section>
      <ClosingCta />
    </>
  );
}
