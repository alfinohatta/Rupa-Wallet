import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Collections } from '@/components/sections/collections';
import { Characters } from '@/components/sections/characters';
import { Pricing } from '@/components/sections/pricing';
import { Testimonials } from '@/components/sections/testimonials';
import { Partners } from '@/components/sections/partners';
import { Events } from '@/components/sections/events';
import { Faq } from '@/components/sections/faq';
import { Careers } from '@/components/sections/careers';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Collections />
        <Characters />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <Faq />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
