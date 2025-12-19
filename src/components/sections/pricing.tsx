import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Personal",
    price: "Free",
    description: "For your daily transactions and personal finances.",
    features: [
      "Instant P2P Transfers",
      "Nationwide QRIS Payments",
      "Digital Bill Payments",
      "Up to Rp 20.000.000 wallet limit",
    ],
    isFeatured: false,
  },
  {
    name: "Business",
    price: "Rp 149.000",
    pricePeriod: "/month",
    description: "For SMEs, online stores, and growing ventures.",
    features: [
      "All Personal features, plus:",
      "Online Payment Gateway APIs",
      "Rupa POS Lite System",
      "Bulk Payouts & Payroll",
      "Up to Rp 200.000.000 wallet limit",
    ],
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Tailored solutions for large-scale operations.",
    features: [
      "All Business features, plus:",
      "Dedicated Integration Support",
      "Advanced Fraud & Risk Engine",
      "Custom API Endpoints & Limits",
      "On-premise deployment options",
    ],
    isFeatured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 section-bg">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Transparent Pricing</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Plans for Every Scale</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            From personal use to enterprise-level demands, we offer powerful, transparently-priced plans. No hidden fees, just pure value.
          </p>
        </div>
        <div className="mx-auto grid max-w-md gap-8 mt-12 lg:max-w-5xl lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col transform transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-2xl ${tier.isFeatured ? 'border-primary shadow-2xl scale-110 shadow-primary/40' : 'hover:shadow-accent/20'}`}>
              <CardHeader className={`${tier.isFeatured ? 'bg-primary/10' : ''}`}>
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div>
                  <span className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">{tier.price}</span>
                  {tier.pricePeriod && <span className="text-muted-foreground text-lg">{tier.pricePeriod}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1 pt-6">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                      <span className="text-base">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6">
                <Button className="w-full" size="lg" variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
