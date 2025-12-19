import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    id: 'event-1',
    title: 'Indonesia Digital NEXT Summit 2024',
    date: 'November 12-14, 2024',
    location: 'Jakarta Convention Center',
    description: 'Rupa Wallet is a proud platinum sponsor. Visit our interactive booth to experience the future of payments and hear our CEO\'s keynote on financial inclusion.'
  },
  {
    id: 'event-2',
    title: 'SME Digital Transformation Expo',
    date: 'December 5, 2024',
    location: 'Online / Virtual Event',
    description: 'Join our exclusive webinar on "Unlocking Growth: Rupa Wallet for SMEs". We\'ll provide practical strategies and a live Q&A session.'
  }
];

export function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 section-bg section-bg-alt">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Community & Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Connect, Learn, and Grow With Us</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We actively participate in and host events that push the boundaries of fintech. Join us to network with industry leaders, gain valuable insights, and be part of the conversation shaping Indonesia's digital future.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 mt-12 sm:grid-cols-1 md:grid-cols-2 perspective-1000">
          {events.map(event => {
            const eventImage = PlaceHolderImages.find(img => img.id === event.id);
            return (
              <Card key={event.id} className="overflow-hidden group transform transition-all duration-700 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/30 hover:[transform:rotateY(-10deg)_rotateX(3deg)]">
                {eventImage && (
                  <div className="overflow-hidden">
                    <Image
                      src={eventImage.imageUrl}
                      alt={event.title}
                      width={600}
                      height={400}
                      className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      data-ai-hint={eventImage.imageHint}
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl font-bold group-hover:text-primary transition-colors">{event.title}</CardTitle>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{event.description}</CardDescription>
                  <Button asChild variant="link" className="p-0 mt-4 group/link text-base">
                    <Link href="#">
                      Register Now <ArrowRight className="ml-2 h-4 w-4 group-hover/link:translate-x-2 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
