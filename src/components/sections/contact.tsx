import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Contact Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Get in Touch</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              We'd love to hear from you. Whether you have a question about our features, pricing, or anything else, our team is ready to answer all your questions.
            </p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Input id="name" placeholder="Your Name" />
            </div>
            <div className="space-y-2">
              <Input id="email" type="email" placeholder="Your Email" />
            </div>
            <div className="space-y-2">
              <Textarea id="message" placeholder="Your Message" rows={4} />
            </div>
            <Button type="submit">Send Message</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
