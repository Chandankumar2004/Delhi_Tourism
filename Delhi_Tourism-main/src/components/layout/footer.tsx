import { MountainIcon, Twitter, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '../ui/separator';
import { navLinks } from '@/lib/delhi-data';

export default function Footer() {
  return (
    <footer className="border-t border-white/20 bg-background/50 backdrop-blur-lg text-foreground">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="flex flex-wrap justify-around items-start gap-8 text-center md:text-left">
          {/* Delhi Explorer */}
          <div className="flex-1 min-w-[200px]">
            <Link href="/" className="flex items-center justify-center md:justify-start space-x-2 mb-2">
              <MountainIcon className="h-8 w-8 text-primary" />
              <span className="font-bold font-headline text-2xl">Delhi Explorer</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your ultimate guide to exploring the heart of India.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex-1 min-w-[200px]">
            <h3 className="font-headline font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-foreground/80 transition-colors hover:text-primary font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Us */}
          <div className="flex-1 min-w-[200px]">
            <h3 className="font-headline font-semibold text-lg mb-4">Contact Us</h3>
            <div className="flex flex-col space-y-2">
              <p className="text-foreground/80">Chandan Kumar</p>
              <p className="text-foreground/80">+91 9304335185</p>
              <p className="text-foreground/80">chandan32005c@gmail.com</p>
            </div>
          </div>

          {/* Connect With Us */}
          <div className="flex-1 min-w-[200px]">
            <h3 className="font-headline font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="flex justify-center md:justify-start space-x-4">
              <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">
                <Twitter className="h-7 w-7" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">
                <Instagram className="h-7 w-7" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-foreground/80 hover:text-primary transition-colors">
                <Facebook className="h-7 w-7" />
                <span className="sr-only">Facebook</span>
              </Link>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/10" />
        <div className="text-center">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Delhi Explorer. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
