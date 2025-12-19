import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Siti Aisyah",
    title: "Online Shop Owner",
    avatarId: "testimonial-1",
    quote: "Rupa Wallet has transformed my business. Receiving payments is now instant and hassle-free, which my customers love. The business dashboard is a game-changer for tracking sales."
  },
  {
    name: "Budi Santoso",
    title: "Freelance Developer",
    avatarId: "testimonial-2",
    quote: "As a freelancer, getting paid on time is crucial. Rupa Wallet's payment links make it incredibly easy for my clients to pay me. The low fees are a huge bonus too!"
  },
  {
    name: "Dewi Lestari",
    title: "Student",
    avatarId: "testimonial-3",
    quote: "I use Rupa Wallet for everything - from buying coffee to splitting bills with friends. It's so convenient and the app is really user-friendly. I can't imagine my daily life without it."
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">What Our Users Say</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Trusted by Thousands</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Hear from our satisfied users who have experienced the Rupa Wallet difference.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => {
                const avatarImage = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="h-full flex flex-col">
                        <CardContent className="flex-1 p-6 flex flex-col justify-between">
                          <blockquote className="text-lg font-semibold leading-snug">
                            “{testimonial.quote}”
                          </blockquote>
                          <div className="mt-6 flex items-center gap-4">
                            <Avatar>
                              {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{testimonial.name}</p>
                              <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
