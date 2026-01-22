import Link from 'next/link';
import { Menu, MountainIcon } from 'lucide-react';
import { navLinks } from '@/lib/delhi-data';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-background/50 backdrop-blur-lg supports-[backdrop-filter]:bg-background/50">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-xl sm:inline-block">Delhi Explorer</span>
        </Link>
        <nav className="hidden items-center space-x-4 text-sm font-medium sm:flex lg:space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-foreground/80 transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="sm:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                  <MountainIcon className="h-6 w-6 text-primary" />
                  <span>Delhi Explorer</span>
                </Link>
              </SheetTitle>
            </SheetHeader>
            <nav className="grid gap-4 text-base font-medium mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
