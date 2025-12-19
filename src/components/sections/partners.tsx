import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const partnerIds = ['partner-1', 'partner-2', 'partner-3', 'partner-4', 'partner-5'];
// We're duplicating the logos to create a seamless looping effect.
const partners = [...PlaceHolderImages.filter(img => partnerIds.includes(img.id)), ...PlaceHolderImages.filter(img => partnerIds.includes(img.id))];

const partnerLanes = [
  { logos: partners.slice(0, 5), animation: 'animate-scroll' },
  { logos: partners.slice(3, 8), animation: 'animate-scroll-reverse' },
  { logos: partners.slice(2, 7), animation: 'animate-scroll' },
];

export function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 section-bg">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Our Partner Highway
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We collaborate with a diverse network of industry leaders. This synergy, represented by our multi-lane highway of partners moving together, drives mutual growth and innovation.
          </p>
        </div>
        <div className="relative flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
          {partnerLanes.map((lane, laneIndex) => (
            <div key={laneIndex} className="flex-shrink-0 flex items-center justify-around gap-12">
              <div className={`flex gap-12 ${lane.animation}`}>
                {lane.logos.map((partner, logoIndex) => (
                  <div key={`${laneIndex}-${logoIndex}`} className="flex-shrink-0 w-40 flex justify-center">
                    <Image
                      src={partner.imageUrl}
                      alt={partner.description}
                      width={140}
                      height={70}
                      className="object-contain aspect-[2/1] grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
                      data-ai-hint={partner.imageHint}
                    />
                  </div>
                ))}
              </div>
               <div className={`flex gap-12 ${lane.animation}`} aria-hidden="true">
                {lane.logos.map((partner, logoIndex) => (
                  <div key={`${laneIndex}-${logoIndex}-clone`} className="flex-shrink-0 w-40 flex justify-center">
                    <Image
                      src={partner.imageUrl}
                      alt={partner.description}
                      width={140}
                      height={70}
                      className="object-contain aspect-[2/1] grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
                      data-ai-hint={partner.imageHint}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
