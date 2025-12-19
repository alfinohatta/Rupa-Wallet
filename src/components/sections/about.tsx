import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';

export function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 section-bg section-bg-alt">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Our Vision</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Forging a New Era of Digital Finance in Indonesia
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Rupa Wallet was born from a simple yet powerful idea: to make digital finance universally accessible across Indonesia's diverse archipelago. We saw the challenges—complex systems, high barriers, and a lack of trust—and envisioned a solution that was intuitive, secure, and built for the Indonesian people.
            </p>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Our journey is one of relentless innovation and deep commitment to financial inclusion. We are not just creating a payment app; we are building a digital financial ecosystem that empowers warungs, supports entrepreneurs, and connects communities, one transaction at a time.
            </p>
          </div>
          <div className="flex justify-center group perspective-1000">
            {aboutImage && (
              <Card className="overflow-hidden shadow-2xl transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:[transform:rotateY(15deg)_rotateX(5deg)] group-hover:shadow-primary/30">
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={500}
                  className="object-cover"
                  data-ai-hint={aboutImage.imageHint}
                />
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
