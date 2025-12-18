import React from 'react';
import { Bed, Bath, Square, MapPin } from 'lucide-react';
import { Property } from '@/lib/data';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
interface PropertyCardProps {
  listing: Property;
}
export function PropertyCard({ listing }: PropertyCardProps) {
  return (
    <Card className="group overflow-hidden border-none shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={listing.imageUrl}
          alt={listing.title}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className={listing.type === 'Rent' ? 'bg-forest-900 text-sand-500' : 'bg-accent text-white'}>
            For {listing.type}
          </Badge>
          {listing.featured && (
            <Badge variant="outline" className="bg-white/90 backdrop-blur-sm border-none text-forest-900">
              Featured
            </Badge>
          )}
        </div>
        <div className="absolute bottom-4 left-4">
          <p className="text-2xl font-bold text-white drop-shadow-md">
            ${listing.price.toLocaleString()}{listing.type === 'Rent' ? '/mo' : ''}
          </p>
        </div>
      </div>
      <CardContent className="p-5">
        <h3 className="text-lg font-bold text-forest-900 mb-2 line-clamp-1">{listing.title}</h3>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">{listing.address}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-forest-700 font-medium">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4" />
            <span>{listing.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" />
            <span>{listing.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="h-4 w-4" />
            <span>{listing.sqft} sqft</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}