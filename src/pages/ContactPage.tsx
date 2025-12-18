import React from 'react';
import { SITE_CONFIG } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { toast } from 'sonner';
export function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you within 24 hours.");
    (e.target as HTMLFormElement).reset();
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-12 md:py-20">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-forest-900">Get in Touch</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether you're a property owner looking for management or a tenant searching for a home, we're here to help.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <Card className="border-none shadow-soft p-2">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="Jane" required className="bg-sand-50 border-sand-200" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" required className="bg-sand-50 border-sand-200" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="jane@example.com" required className="bg-sand-50 border-sand-200" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" placeholder="Property Inquiry" required className="bg-sand-50 border-sand-200" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us how we can help..." 
                    className="min-h-[150px] bg-sand-50 border-sand-200" 
                    required 
                  />
                </div>
                <Button type="submit" className="w-full bg-forest-900 text-sand-500 hover:bg-forest-800 h-12 text-lg">
                  Send Message <Send className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </CardContent>
          </Card>
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-soft border border-sand-100 flex items-start gap-4">
                <div className="bg-sand-100 p-3 rounded-xl text-forest-900">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-forest-900">Phone</h3>
                  <p className="text-muted-foreground">{SITE_CONFIG.phone}</p>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-soft border border-sand-100 flex items-start gap-4">
                <div className="bg-sand-100 p-3 rounded-xl text-forest-900">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-forest-900">Email</h3>
                  <p className="text-muted-foreground">{SITE_CONFIG.email}</p>
                </div>
              </div>
            </div>
            <div className="bg-forest-900 text-sand-100 p-8 rounded-2xl shadow-xl space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-sand-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl text-sand-500">Our Office</h3>
                  <p className="text-sand-200/80 leading-relaxed">
                    {SITE_CONFIG.address}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-sand-500 shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-xl text-sand-500">Business Hours</h3>
                  <p className="text-sand-200/80">Monday - Friday: 9:00 AM - 5:00 PM</p>
                  <p className="text-sand-200/80">Saturday: By Appointment</p>
                  <p className="text-sand-200/80">Sunday: Closed</p>
                </div>
              </div>
            </div>
            {/* Placeholder Map */}
            <div className="aspect-video rounded-2xl overflow-hidden shadow-soft relative group">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                alt="Map Placeholder"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-forest-900/20 flex items-center justify-center">
                <Button variant="secondary" className="bg-white/90 backdrop-blur-sm text-forest-900">
                  Open in Google Maps
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}