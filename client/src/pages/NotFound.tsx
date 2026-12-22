import { Link } from 'react-router';
import { Picture } from '../components/Picture';
import { ArrowLink } from '../components/ui';

export default function NotFound() {
  return (
    <section className="shell grid min-h-svh items-center gap-12 pt-32 pb-20 lg:grid-cols-2">
      <div>
        <h1 className="text-title">This room does not exist</h1>
        <p className="mt-6 max-w-md text-lg text-umber">The page may have moved, or the address may have a typo.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3"><Link to="/" className="btn btn-solid">Go to the home page</Link><ArrowLink to="/projects">See our projects</ArrowLink></div>
      </div>
      <div className="mx-auto w-full max-w-xl"><Picture name="alcove" alt="" fit="contain" sizes="(min-width: 1024px) 45vw, 92vw" /></div>
    </section>
  );
}
