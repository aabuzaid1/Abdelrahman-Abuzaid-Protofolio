import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Offers from '@/components/Offers';
import Method from '@/components/Method';
import Work from '@/components/Work';
import Reels from '@/components/Reels';
import Journey from '@/components/Journey';
import Certificates from '@/components/Certificates';
import Beliefs from '@/components/Beliefs';
import Contact from '@/components/Contact';
import SideRail from '@/components/SideRail';
import SmoothScroll from '@/components/motion/SmoothScroll';
import { TornEnd } from '@/components/paper/Paper';
import { CursorLabel } from '@/components/motion/primitives';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CursorLabel />
      <Nav />
      <SideRail />
      {/* Everything above the footer sits on its own layer so the footer can be revealed beneath it */}
      <main className="stock-velvet relative z-10">
        <div className="relative">
          <Hero />
          <Offers />
        </div>
        <Method />
        <Work />
        <Reels />
        <Journey />
        <Certificates />
        <Beliefs />
        <TornEnd />
      </main>
      <Contact />
    </>
  );
}
