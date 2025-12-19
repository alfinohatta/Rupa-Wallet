import Link from 'next/link';
import { Gem } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Gem className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">Rupa Wallet</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Empowering Indonesia with seamless and secure digital payments.
            </p>
          </div>
          <div className="md:col-start-3 flex flex-col space-y-2 text-sm">
            <h4 className="font-semibold mb-2">Legal</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Cookie Policy</Link>
          </div>
          <div className="flex flex-col space-y-2 text-sm">
            <h4 className="font-semibold mb-2">Connect</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Contact Us</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">LinkedIn</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Twitter</Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Rupa Wallet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
