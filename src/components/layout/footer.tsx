import Link from 'next/link';
import { Gem, Twitter, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section-bg section-bg-alt border-t border-border/20">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          <div className="md:col-span-4 flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Gem className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl tracking-tight">Rupa Wallet</span>
            </Link>
            <p className="text-muted-foreground text-base pr-4">
              Empowering Indonesia with seamless and secure digital payments, one transaction at a time.
            </p>
            <div className="flex items-center space-x-3 mt-2">
              <Button variant="outline" size="icon" className="group rounded-full bg-transparent hover:bg-primary/10 transition-all duration-300">
                <Twitter className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Button>
              <Button variant="outline" size="icon" className="group rounded-full bg-transparent hover:bg-primary/10 transition-all duration-300">
                <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Button>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-semibold text-lg mb-4">Company</h4>
            <div className="flex flex-col space-y-3">
              <Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              <Link href="#careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link>
              <Link href="#events" className="text-muted-foreground hover:text-primary transition-colors">Events</Link>
              <Link href="#partners" className="text-muted-foreground hover:text-primary transition-colors">Partners</Link>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-semibold text-lg mb-4">Legal</h4>
            <div className="flex flex-col space-y-3">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-semibold text-lg mb-4">Subscribe to Our Newsletter</h4>
            <p className="text-muted-foreground mb-4">Get the latest news, updates, and special offers from Rupa Wallet.</p>
            <div className="flex w-full max-w-md items-center space-x-2">
              <Input type="email" placeholder="Enter your email" className="h-12 flex-1 text-base" />
              <Button type="submit" size="icon" className="h-12 w-12 flex-shrink-0">
                <Send className="h-5 w-5" />
              </Button>
            </div>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-border/20 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Rupa Wallet. All rights reserved. A new standard for digital finance in Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
