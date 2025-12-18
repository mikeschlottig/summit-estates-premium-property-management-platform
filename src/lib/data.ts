export interface Property {
  id: string;
  title: string;
  price: number;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  type: 'Rent' | 'Sale';
  category: 'Residential' | 'Commercial' | 'Luxury';
  imageUrl: string;
  featured?: boolean;
}
export interface NavItem {
  label: string;
  href: string;
}
export const SITE_CONFIG = {
  name: "Summit Estates",
  tagline: "Elevated Property Management in Southern Oregon",
  email: "hello@summitestates.com",
  phone: "(541) 555-0123",
  address: "123 Alpine Way, Medford, OR 97501",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    linkedin: "https://linkedin.com"
  }
};
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Listings", href: "/listings" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];
export const ALL_LISTINGS: Property[] = [
  {
    id: "1",
    title: "Riverfront Modern Retreat",
    price: 4500,
    address: "782 Rogue River Dr, Grants Pass, OR",
    beds: 3,
    baths: 2.5,
    sqft: 2400,
    type: "Rent",
    category: "Luxury",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "2",
    title: "Lithia Park Craftsman",
    price: 875000,
    address: "45 Granite St, Ashland, OR",
    beds: 4,
    baths: 3,
    sqft: 3100,
    type: "Sale",
    category: "Residential",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "3",
    title: "Downtown Medford Loft",
    price: 2100,
    address: "100 E Main St, Medford, OR",
    beds: 1,
    baths: 1,
    sqft: 950,
    type: "Rent",
    category: "Commercial",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "4",
    title: "Applegate Valley Vineyard Estate",
    price: 2450000,
    address: "1200 Thompson Creek Rd, Applegate, OR",
    beds: 5,
    baths: 4.5,
    sqft: 5200,
    type: "Sale",
    category: "Luxury",
    imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "5",
    title: "Jacksonville Historic Cottage",
    price: 3200,
    address: "210 N 3rd St, Jacksonville, OR",
    beds: 2,
    baths: 2,
    sqft: 1450,
    type: "Rent",
    category: "Residential",
    imageUrl: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "6",
    title: "East Medford Family Home",
    price: 525000,
    address: "3422 Hillcrest Rd, Medford, OR",
    beds: 3,
    baths: 2,
    sqft: 1850,
    type: "Sale",
    category: "Residential",
    imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80"
  }
];
export const FEATURED_PROPERTIES = ALL_LISTINGS.filter(p => p.featured);
export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Property Owner",
    content: "Summit Estates has transformed how I manage my rentals. Their attention to detail and local expertise is unmatched in Southern Oregon."
  },
  {
    name: "Michael Chen",
    role: "Tenant",
    content: "The most professional property management team I've ever dealt with. Maintenance requests are handled instantly and the staff is wonderful."
  }
];