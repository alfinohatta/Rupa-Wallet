import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from 'next/link';

export function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 section-bg section-bg-alt">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Build the Future With Us</h2>
        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl mt-4">
          Are you a builder, a dreamer, a problem-solver? We're a team of passionate innovators dedicated to solving complex challenges in fintech. Explore our open roles and find your place at Rupa Wallet.
        </p>
        <Button asChild size="lg" className="mt-8 group transform transition-transform duration-300 ease-in-out hover:scale-105 active:scale-95 hover:shadow-2xl hover:shadow-primary/40">
            <Link href="#">
                Explore Career Opportunities
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </Button>
      </div>
    </section>
  );
}
