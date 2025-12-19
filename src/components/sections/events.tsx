import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const events = [
  {
    id: 'event-1',
    title: 'Fintech Indonesia Summit 2024',
    date: 'November 12, 2024',
    location: 'Jakarta Convention Center',
    description: 'Join us at the largest fintech event in the region where our CEO will be a keynote speaker.'
  },
  {
    id: 'event-2',
    title: 'Rupa Wallet for SMEs: A Workshop',
    date: 'December 5, 2024',
    location: 'Online Webinar',
    description: 'Learn how to leverage Rupa Wallet to grow your small or medium enterprise in this free online workshop.'
  }
];

export function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Events</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Join Us at Our Next Event</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Connect with our team, learn from industry experts, and discover the future of digital payments.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-8 mt-12 sm:grid-cols-1 md:grid-cols-2">
          {events.map(event => {
            const eventImage = PlaceHolderImages.find(img => img.id === event.id);
            return (
              <Card key={event.id} className="overflow-hidden">
                {eventImage && (
                  <Image
                    src={eventImage.imageUrl}
                    alt={event.title}
                    width={600}
                    height={400}
                    className="aspect-[3/2] w-full object-cover"
                    data-ai-hint={eventImage.imageHint}
                  />
                )}
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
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
                  <Button asChild variant="link" className="p-0 mt-4 group">
                    <Link href="#">
                      Learn More <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
