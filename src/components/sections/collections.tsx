import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const collectionItems = [
  { id: 'service-1', title: 'Payment Gateways', description: 'Integrate Rupa for seamless checkouts.' },
  { id: 'service-2', title: 'Point of Sale', description: 'Modern solutions for retail businesses.' },
  { id: 'service-3', title: 'Instant Payouts', description: 'Access your funds in real-time.' },
];

export function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-4">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Business Solutions</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Powering Every Transaction
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From online stores to brick-and-mortar shops, Rupa Wallet provides the tools you need to succeed in the digital age. Our robust platform ensures that every payment is smooth, secure, and swift.
                </p>
                <Button asChild className="group">
                    <Link href="#pricing">
                        Explore Business Plans
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </div>
            <div className="grid gap-6">
                {collectionItems.map((item) => {
                    const itemImage = PlaceHolderImages.find(img => img.id === item.id);
                    return (
                        <Card key={item.id} className="hover:shadow-lg transition-shadow">
                            <CardContent className="flex items-center gap-4 p-4">
                            {itemImage && (
                                <Image
                                src={itemImage.imageUrl}
                                alt={item.title}
                                width={80}
                                height={80}
                                className="rounded-md object-cover"
                                data-ai-hint={itemImage.imageHint}
                                />
                            )}
                            <div className="flex-1">
                                <h3 className="font-semibold">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                            </CardContent>
                        </Card>
                    );
                })}
            </div>
        </div>
      </div>
    </section>
  );
}
