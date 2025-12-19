import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Personal",
    price: "Free",
    description: "For individuals and personal use.",
    features: [
      "Instant Transfers",
      "QR Payments",
      "Bill Payments",
      "Up to Rp 10.000.000 wallet size",
    ],
    isFeatured: false,
  },
  {
    name: "Business",
    price: "Rp 150.000",
    pricePeriod: "/month",
    description: "For small businesses and merchants.",
    features: [
      "All Personal features",
      "Payment Gateway Integration",
      "Point of Sale (POS) Lite",
      "Up to Rp 100.000.000 wallet size",
    ],
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale operations.",
    features: [
      "All Business features",
      "Dedicated Account Manager",
      "Advanced API Access",
      "Custom Wallet & Transfer Limits",
    ],
    isFeatured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing Plans</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Find the Perfect Plan</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Choose the plan that fits your needs. All plans come with our commitment to security and reliability.
          </p>
        </div>
        <div className="mx-auto grid max-w-md gap-8 mt-12 lg:max-w-5xl lg:grid-cols-3">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isFeatured ? 'border-primary shadow-2xl' : ''}`}>
              <CardHeader className={tier.isFeatured ? 'bg-primary/10' : ''}>
                <CardTitle>{tier.name}</CardTitle>
                <CardDescription>{tier.description}</CardDescription>
                <div>
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.pricePeriod && <span className="text-muted-foreground">{tier.pricePeriod}</span>}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                  {tier.name === "Enterprise" ? "Contact Sales" : "Choose Plan"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
