import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is Rupa Wallet secure?",
    answer: "Yes, security is our top priority. We use multi-layered encryption, biometric authentication, and real-time fraud detection to ensure your funds and data are always protected."
  },
  {
    question: "What are the fees for using Rupa Wallet?",
    answer: "Most of our core services, like transfers between Rupa users and QR payments, are free. We have small, transparent fees for certain services like international remittance, which are among the lowest in the market."
  },
  {
    question: "Can I use Rupa Wallet for my business?",
    answer: "Absolutely! We offer a Rupa Business account with features like payment gateway integration, a simple POS system, and tools to manage your sales and customers. Check our Pricing section for more details."
  },
  {
    question: "Where can I use Rupa Wallet?",
    answer: "You can use Rupa Wallet at millions of merchants across Indonesia that accept QRIS payments. You can also use it for online checkouts, bill payments, and sending money to any bank account in the country."
  },
    {
    question: "How do I top up my Rupa Wallet balance?",
    answer: "You can easily top up your balance via bank transfer from any Indonesian bank, through our network of partner convenience stores, or by receiving money from other Rupa Wallet users."
  }
];

export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">FAQ</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
