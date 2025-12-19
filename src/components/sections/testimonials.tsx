import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Ibu Siti Aisyah",
    title: "Owner, Kopi Kenangan Manis",
    avatarId: "testimonial-1",
    quote: "Switching to Rupa Business was a revolutionary step for my coffee shop. The QRIS payments are flawless and instant, which is critical during our morning rush. More importantly, the daily sales analytics are incredibly insightful, allowing me to optimize my inventory and reduce waste. My customers appreciate the speed, and I love the efficiency."
  },
  {
    name: "Budi Santoso",
    title: "Freelance UI/UX Designer",
    avatarId: "testimonial-2",
    quote: "Rupa Wallet has fundamentally changed how I manage my freelance finances. Sending a professional payment link and getting paid instantly, without the high fees of other platforms, means I have better cash flow. It's a game-changer for solo entrepreneurs who need reliability and low overhead."
  },
  {
    name: "Dewi Lestari",
    title: "University Student & Part-time Barista",
    avatarId: "testimonial-3",
    quote: "As a student juggling classes and a part-time job, Rupa Wallet is my financial command center. I use it for everything from splitting lunch bills ('patungan') with friends, to paying for my transport and buying data packages. The security gives me peace of mind, and its simplicity means I rarely carry a physical wallet anymore."
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32 section-bg section-bg-alt">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Voices of Our Community</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Why Indonesia Loves Rupa Wallet</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From small business owners to students, our users are at the heart of everything we do. Here's what they have to say about their experience with Rupa Wallet.
          </p>
        </div>
        <div className="mt-12">
          <Carousel
            opts={{ align: "start", loop: true }}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => {
                const avatarImage = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4 h-full">
                      <Card className="h-full flex flex-col bg-background/50 shadow-lg transition-all duration-500 ease-in-out transform hover:scale-105 hover:shadow-2xl hover:shadow-accent/20">
                        <CardContent className="flex-1 p-6 flex flex-col justify-between">
                          <blockquote className="text-xl font-semibold leading-snug text-foreground">
                            “{testimonial.quote}”
                          </blockquote>
                          <div className="mt-6 flex items-center gap-4">
                            <Avatar className="h-16 w-16 ring-4 ring-primary/50 ring-offset-4 ring-offset-background">
                              {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint} />}
                              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-bold text-lg">{testimonial.name}</p>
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
            <CarouselPrevious className="transform-gpu hover:scale-110 active:scale-95 transition-transform"/>
            <CarouselNext className="transform-gpu hover:scale-110 active:scale-95 transition-transform" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
