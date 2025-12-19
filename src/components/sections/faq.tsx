import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does Rupa Wallet guarantee the security of my funds?",
    answer: "Security is the bedrock of Rupa Wallet. We employ bank-grade, multi-layered encryption, mandatory biometric verification for sensitive actions, and a proprietary AI-powered fraud detection system that monitors transactions in real-time to ensure your assets are always secure."
  },
  {
    question: "What is the fee structure for Rupa Wallet services?",
    answer: "We believe in transparency. Core services like peer-to-peer transfers and QRIS payments are completely free. For specialized services such as international remittance or our Business Payment Gateway, we charge a small, clearly stated fee—among the most competitive in the market."
  },
  {
    question: "Is Rupa Wallet suitable for a growing business?",
    answer: "Absolutely. Rupa Business is an all-in-one platform featuring payment gateway APIs, a lightweight yet powerful POS system, employee payroll tools, and advanced analytics to help you scale. Explore our pricing section for a plan that fits your business needs."
  },
  {
    question: "What is the extent of Rupa Wallet's merchant network?",
    answer: "You can use Rupa Wallet at millions of merchants nationwide that accept QRIS payments. Our network is constantly expanding, from national chains to your local warung. We also support payments for most major online services and utility bills."
  },
  {
    question: "What are the available methods to top up my balance?",
    answer: "Topping up is simple. You can use virtual account transfers from any bank in Indonesia, credit/debit cards, or visit one of our thousands of partner convenience stores (Indomaret, Alfamart, etc.) for a cash top-up. You can also instantly receive funds from other Rupa Wallet users."
  }
];

export function Faq() {
  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 section-bg">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-bold uppercase tracking-wider text-primary">Common Questions</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Your Questions, Answered</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We've compiled answers to the most common questions about our platform. If you don't find your answer here, please don't hesitate to reach out to our support team.
          </p>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-2 border-border/50 rounded-lg bg-card/50 px-6">
                <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground pb-6 prose prose-invert max-w-none">
                  <p>{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
