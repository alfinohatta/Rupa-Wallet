import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wallet, Shield, Zap, QrCode, Receipt, Globe } from "lucide-react";

const services = [
  {
    icon: Wallet,
    title: "Digital Wallet",
    description: "A secure and easy way to store your money digitally and make payments on the go."
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    description: "Multi-layered security protocols to protect your funds and data at all times."
  },
  {
    icon: Zap,
    title: "Instant Transfers",
    description: "Send and receive money instantly from anyone, anywhere in Indonesia."
  },
  {
    icon: QrCode,
    title: "QR Code Payments",
    description: "Make cashless payments at millions of merchants with a simple scan."
  },
  {
    icon: Receipt,
    title: "Bill Payments",
    description: "Pay for electricity, water, internet, and more, all from within the app."
  },
  {
    icon: Globe,
    title: "Global Remittance",
    description: "Low-cost and fast international money transfers to support you and your family."
  }
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Our Services</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need in One Wallet</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Rupa Wallet offers a comprehensive suite of services designed to make your financial life simpler and more secure.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <CardHeader className="gap-4">
                <div className="bg-primary/10 p-3 rounded-full self-start">
                   <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
