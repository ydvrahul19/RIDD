import Link from 'next/link';
import { site, callLink } from '@/config/site';

export default function NotFound() {
  return (
    <section className="nf"><div className="wrap">
      <p className="nf-code">404</p>
      <h1>We couldn’t find that page</h1>
      <p>It may have moved. You can go back home, or call us any time on {site.phoneDisplay}.</p>
      <div className="row-btns" style={{ justifyContent: 'center' }}><Link className="btn btn-navy btn-lg" href="/">Back to home</Link><a className="btn btn-ghost btn-lg" href={callLink()}>Call us</a></div>
    </div></section>
  );
}
