import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Star, Clock, Search } from 'lucide-react';
import { FEATURED_PROPERTIES, SITE_CONFIG, TESTIMONIALS } from '@/lib/data';
import { PropertyCard } from '@/components/shared/PropertyCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
export function HomePage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80" 
            alt="Southern Oregon Landscape"
            className="w-full h-full object-cover brightness-[0.65]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
              Elevated Living in <br />
              <span className="text-sand-500">Southern Oregon</span>
            </h1>
            <p className="text-xl md:text-2xl text-sand-100/90 max-w-2xl mx-auto font-light">
              Premium property management and real estate services tailored to the unique spirit of the Pacific Northwest.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="bg-sand-500 text-forest-900 hover:bg-sand-400 text-lg px-8" asChild>
                <Link to="/listings">Explore Listings</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 text-lg px-8">
                Our Services
              </Button>
            </div>
          </div>
        </div>
        {/* Quick Search Bar */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-4xl px-4 z-20">
          <div className="bg-white p-4 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search by city, neighborhood, or zip..." className="pl-10 h-12 border-none bg-sand-50" />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <Button className="h-12 px-8 bg-forest-900 text-sand-500 w-full md:w-auto">Search</Button>
            </div>
          </div>
        </div>
      </section>
      {/* Featured Properties */}
      <section className="py-24 md:py-32 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-forest-900">Featured Properties</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Hand-picked selections from our exclusive portfolio of residential and luxury estates.
              </p>
            </div>
            <Button variant="ghost" className="text-forest-900 font-semibold group" asChild>
              <Link to="/listings" className="flex items-center gap-2">
                View All Listings <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_PROPERTIES.map((property) => (
              <PropertyCard key={property.id} listing={property} />
            ))}
          </div>
        </div>
      </section>
      {/* Why Choose Us */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-900">The Summit Advantage</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We combine deep local knowledge with modern technology to deliver a seamless experience for owners and tenants alike.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Trusted Expertise", desc: "Over 15 years of experience navigating the Southern Oregon real estate market." },
              { icon: Clock, title: "24/7 Support", desc: "Our dedicated team is always available to handle maintenance and emergencies." },
              { icon: Star, title: "Premium Marketing", desc: "High-end photography and targeted digital strategies for every property." }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center space-y-4">
                <div className="h-16 w-16 rounded-2xl bg-sand-100 flex items-center justify-center text-forest-900">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-forest-900">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-24 md:py-32 bg-forest-900 text-sand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                What our clients say about <span className="text-sand-500">Summit Estates</span>
              </h2>
              <p className="text-sand-200/80 text-lg">
                We pride ourselves on building lasting relationships with property owners and residents across the Rogue Valley.
              </p>
              <Button className="bg-sand-500 text-forest-900 hover:bg-sand-400">
                Read More Reviews
              </Button>
            </div>
            <div className="grid gap-6">
              {TESTIMONIALS.map((t, i) => (
                <Card key={i} className="bg-forest-800 border-forest-700 text-sand-100">
                  <CardContent className="p-8 space-y-4">
                    <p className="text-lg italic text-sand-200">"{t.content}"</p>
                    <div>
                      <p className="font-bold text-sand-500">{t.name}</p>
                      <p className="text-sm text-sand-200/60">{t.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}