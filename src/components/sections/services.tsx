import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Wallet, Shield, Zap, QrCode, Receipt, Globe } from "lucide-react";

const services = [
  {
    icon: Wallet,
    title: "Unified Digital Wallet",
    description: "Consolidate your finances in one secure, elegant app. Store funds, track spending, and manage your money with intuitive tools."
  },
  {
    icon: Shield,
    title: "Ironclad Security",
    description: "Your peace of mind is our priority. We use bank-grade encryption, biometric locks, and real-time fraud monitoring."
  },
  {
    icon: Zap,
    title: "Instantaneous Transfers",
    description: "Send money to friends, family, or businesses in the blink of an eye. No more waiting, no more hassle."
  },
  {
    icon: QrCode,
    title: "Universal QRIS Payments",
    description: "From street vendors to high-end boutiques, pay seamlessly anywhere QRIS is accepted with a quick scan."
  },
  {
    icon: Receipt,
    title: "Integrated Bill Payments",
    description: "Settle your electricity, water, internet, BPJS, and other bills effortlessly within the app. Say goodbye to late fees."
  },
  {
    icon: Globe,
    title: "Seamless Global Remittance",
    description: "Receive money from abroad with competitive exchange rates and low fees, directly into your Rupa Wallet."
  }
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32 section-bg">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Our Features</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Your Financial Life, Simplified</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Rupa Wallet is more than just a payment app. It's a comprehensive suite of financial tools crafted to simplify your life and empower your every transaction.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12 perspective-2000">
          {services.map((service, index) => (
            <Card key={index} className="group transform transition-transform duration-500 ease-in-out hover:scale-110 hover:[transform:rotateY(20deg)_translateZ(20px)] hover:shadow-2xl hover:shadow-primary/30 border-2 border-transparent hover:border-primary/50">
              <CardHeader className="gap-4 p-6">
                <div className="bg-primary/10 p-4 rounded-full self-start transition-all duration-300 group-hover:bg-primary group-hover:scale-110">
                   <service.icon className="h-8 w-8 text-primary transition-all duration-300 group-hover:text-primary-foreground" />
                </div>
                <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
