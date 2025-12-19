import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from 'next/link';

export function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Join Our Team</h2>
        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl mt-4">
          We're looking for passionate individuals to help us build the future of finance in Indonesia.
        </p>
        <Button asChild size="lg" className="mt-6 group">
            <Link href="#">
                View Open Positions
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
        </Button>
      </div>
    </section>
  );
}
