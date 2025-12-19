import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Connect With Us</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Let's Start a Conversation</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Have a question, a partnership idea, or need support? Our team is eager to connect with you. Fill out the form, and we'll get back to you promptly. For enterprise solutions, this is the best way to start.
            </p>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Input id="name" placeholder="Your Full Name" />
            </div>
            <div className="space-y-2">
              <Input id="email" type="email" placeholder="Your Business Email" />
            </div>
            <div className="space-y-2">
              <Textarea id="message" placeholder="How can we help you?" rows={4} />
            </div>
            <Button type="submit" size="lg">Submit Inquiry</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
