import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const collectionItems = [
  { id: 'service-1', title: 'Smart Payment Gateway', description: 'Unlock seamless online checkouts with our intelligent, multi-channel payment gateway.' },
  { id: 'service-2', title: 'Unified POS System', description: 'A modern, cloud-based Point of Sale for retail that syncs inventory, sales, and payments.' },
  { id: 'service-3', title: 'Dynamic Payout Engine', description: 'Automate and accelerate your payouts to vendors, partners, and employees with our powerful engine.' },
];

export function Collections() {
  return (
    <section id="collections" className="w-full py-12 md:py-24 lg:py-32 section-bg section-bg-alt">
      <div className="container px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-4">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Rupa for Business</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                  The Complete Commerce Toolkit
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Go beyond simple payments. Rupa Wallet provides an integrated suite of business tools designed to streamline operations, boost sales, and enhance customer experiences. From online storefronts to physical counters, we have you covered.
                </p>
                <Button asChild className="group transform transition-transform hover:scale-105 hover:shadow-2xl hover:shadow-primary/50">
                    <Link href="#pricing">
                        Discover Business Tiers
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </div>
            <div className="grid gap-6 perspective-1000">
                {collectionItems.map((item) => {
                    const itemImage = PlaceHolderImages.find(img => img.id === item.id);
                    return (
                        <Card key={item.id} className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 transform hover:scale-105 hover:z-10 hover:[transform:rotateY(-10deg)]">
                            <CardContent className="flex items-center gap-4 p-4">
                            {itemImage && (
                                <Image
                                src={itemImage.imageUrl}
                                alt={item.title}
                                width={80}
                                height={80}
                                className="rounded-md object-cover transition-transform duration-500 group-hover:scale-110"
                                data-ai-hint={itemImage.imageHint}
                                />
                            )}
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-2 group-hover:text-primary" />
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
