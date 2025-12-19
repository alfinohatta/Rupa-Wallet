import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Zap, ShieldCheck, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="home"
      className="relative w-full py-24 lg:py-32 xl:py-40 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background -skew-y-6"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(250,204,21,0.15),rgba(255,255,255,0))] animate-pulse"></div>
       <div className="container px-4 md:px-6 relative">
        <div className="grid gap-6 lg:grid-cols-1 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4 text-center">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-amber-300 to-primary">
                The New Standard for Digital Finance.
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Rupa Wallet delivers unparalleled speed, ironclad security, and elegant simplicity, empowering your financial life across Indonesia.
              </p>
            </div>
            <div className="w-full max-w-sm mx-auto space-y-2">
               <div className="flex justify-center gap-4">
                <Button asChild size="lg" className="group transform transition-transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/50">
                    <Link href="#contact">
                    Join Rupa Wallet
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="transform transition-transform hover:scale-105 hover:shadow-xl bg-background/50 backdrop-blur-sm">
                    <Link href="#about">Learn More</Link>
                </Button>
                </div>
            </div>
             <div className="mt-8 flex justify-center gap-x-8 gap-y-4 flex-wrap">
                <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    <span className="font-medium">Lightning-Fast Payments</span>
                </div>
                <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <span className="font-medium">Ironclad Security</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
