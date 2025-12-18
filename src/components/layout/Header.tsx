import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-forest-900 p-1.5 rounded-lg transition-transform group-hover:scale-110">
              <Home className="h-6 w-6 text-sand-500" />
            </div>
            <span className="text-xl font-bold tracking-tight text-forest-900">
              {SITE_CONFIG.name.split(' ')[0]}
              <span className="text-forest-600 font-light">{SITE_CONFIG.name.split(' ')[1]}</span>
            </span>
          </Link>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    "text-sm font-medium transition-all relative py-1",
                    isActive 
                      ? "text-forest-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-forest-900" 
                      : "text-muted-foreground hover:text-forest-900"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button className="bg-forest-900 text-sand-500 hover:bg-forest-800" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </nav>
          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-6 mt-12">
                  {NAV_ITEMS.map((item) => {
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-lg font-medium transition-colors p-2 rounded-lg",
                          isActive 
                            ? "bg-sand-100 text-forest-900" 
                            : "text-muted-foreground hover:bg-sand-50"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Button className="bg-forest-900 text-sand-500 mt-4" asChild onClick={() => setIsOpen(false)}>
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}