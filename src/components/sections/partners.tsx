import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const partnerIds = ['partner-1', 'partner-2', 'partner-3', 'partner-4', 'partner-5'];
const partners = PlaceHolderImages.filter(img => partnerIds.includes(img.id));

export function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32 section-bg">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl text-muted-foreground/80">
            Powering Growth for Indonesia's Most Innovative Companies
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-8 gap-y-4 items-center">
          {partners.map(partner => (
            <div key={partner.id} className="flex justify-center">
              <Image
                src={partner.imageUrl}
                alt={partner.description}
                width={160}
                height={80}
                className="object-contain grayscale hover:grayscale-0 transition-all duration-300"
                data-ai-hint={partner.imageHint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
