import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { SITE_CONFIG, NAV_ITEMS } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
export function Footer() {
  return (
    <footer className="bg-forest-900 text-sand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-sand-500">{SITE_CONFIG.name}</h3>
            <p className="text-sand-200/80 leading-relaxed">
              {SITE_CONFIG.tagline}. Providing premium property management and real estate services across Southern Oregon.
            </p>
            <div className="flex gap-4">
              <a href={SITE_CONFIG.socials.instagram} className="hover:text-sand-500 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href={SITE_CONFIG.socials.facebook} className="hover:text-sand-500 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href={SITE_CONFIG.socials.linkedin} className="hover:text-sand-500 transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-sand-500">Company</h4>
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="text-sand-200/80 hover:text-sand-500 transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-sand-500">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sand-200/80">
                <MapPin className="h-5 w-5 mt-0.5 text-sand-500" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sand-200/80">
                <Phone className="h-5 w-5 text-sand-500" />
                <span>{SITE_CONFIG.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sand-200/80">
                <Mail className="h-5 w-5 text-sand-500" />
                <span>{SITE_CONFIG.email}</span>
              </li>
            </ul>
          </div>
          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-sand-500">Newsletter</h4>
            <p className="text-sm text-sand-200/80 mb-4">Stay updated with the latest market trends and listings.</p>
            <div className="flex flex-col gap-2">
              <Input 
                placeholder="Email address" 
                className="bg-forest-800 border-forest-700 text-sand-100 placeholder:text-sand-200/40"
              />
              <Button className="bg-sand-500 text-forest-900 hover:bg-sand-400">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-forest-800 text-center text-sm text-sand-200/40">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}