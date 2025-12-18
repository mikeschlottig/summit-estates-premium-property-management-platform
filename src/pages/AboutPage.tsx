import React from 'react';
import { TEAM_MEMBERS, SITE_CONFIG } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Users, Award, MapPin } from 'lucide-react';
export function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Our Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold text-forest-900">Our Story</h1>
              <p className="text-xl text-forest-700 font-medium italic">
                "Rooted in the Rogue Valley, committed to excellence."
              </p>
              <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in the heart of Southern Oregon, Summit Estates began with a simple mission: to provide a higher standard of property management that respects both the owner's investment and the tenant's lifestyle.
                </p>
                <p>
                  Over the past two decades, we've grown from a small family operation into the region's premier agency, managing a diverse portfolio of residential, commercial, and luxury properties. Our success is built on local expertise, transparent communication, and a deep love for the Pacific Northwest.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div>
                  <p className="text-3xl font-bold text-forest-900">20+</p>
                  <p className="text-sm text-muted-foreground">Years Experience</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-forest-900">500+</p>
                  <p className="text-sm text-muted-foreground">Properties Managed</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80"
                  alt="Southern Oregon Landscape"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-sand-500 p-8 rounded-2xl shadow-xl hidden md:block max-w-xs">
                <p className="text-forest-900 font-bold text-lg">Headquartered in Medford, OR</p>
                <p className="text-forest-800/80 text-sm mt-2">Serving the entire Rogue Valley with dedicated local teams.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Values Section */}
      <section className="py-20 bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-forest-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Shield, title: "Integrity", desc: "We believe in honest, transparent dealings with every client and tenant." },
              { icon: Users, title: "Community", desc: "We are active participants in the growth and well-being of Southern Oregon." },
              { icon: Award, title: "Excellence", desc: "We strive for the highest standards in property maintenance and service." }
            ].map((value, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-soft text-center space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest-900 text-sand-500 mb-2">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-forest-900">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-forest-900">Meet Our Team</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The dedicated professionals behind Summit Estates' success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <Card key={member.id} className="group border-none shadow-soft hover:shadow-xl transition-all duration-300">
                <div className="aspect-square overflow-hidden rounded-t-xl">
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-bold text-forest-900">{member.name}</h3>
                  <p className="text-forest-600 font-medium mb-4">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}