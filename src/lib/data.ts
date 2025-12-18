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
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  imageUrl: string;
}
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}
export interface FAQItem {
  question: string;
  answer: string;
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
  { label: "Contact", href: "/contact" },
  { label: "Info Hub", href: "/info" }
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
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title: "Southern Oregon Real Estate Trends 2024",
    excerpt: "Discover why the Rogue Valley remains one of the most desirable regions for new homeowners and investors alike.",
    content: "The Southern Oregon real estate market is experiencing a unique shift in 2024. With a growing interest in remote work and sustainable living, areas like Ashland and Jacksonville are seeing increased demand for properties with acreage and high-speed connectivity. We analyze the key drivers behind this growth and what it means for the future of the valley.",
    date: "May 12, 2024",
    author: "James Wilson",
    category: "Market Trends",
    imageUrl: "https://images.unsplash.com/photo-1449156001935-d2863fb22690?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b2",
    title: "Maximizing Your Rental Property ROI",
    excerpt: "Essential tips for property owners looking to increase their monthly yield while maintaining high tenant satisfaction.",
    content: "Property management is more than just collecting rent. It's about strategic improvements and tenant retention. In this guide, we explore how small upgrades in energy efficiency and modern amenities can significantly boost your property's value and attract long-term, reliable tenants.",
    date: "April 28, 2024",
    author: "Sarah Jenkins",
    category: "Management",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "b3",
    title: "The Best Neighborhoods in Medford for Families",
    excerpt: "A deep dive into the school districts, parks, and community vibes of Medford's top residential areas.",
    content: "Choosing a home is choosing a community. Medford offers a diverse range of neighborhoods, from the historic charm of the East Side to the modern developments in the hills. We've ranked the top five neighborhoods based on safety, proximity to Lithia Park, and school ratings.",
    date: "April 15, 2024",
    author: "Michael Chen",
    category: "Local Guide",
    imageUrl: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=800&q=80"
  }
];
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "t1",
    name: "James Wilson",
    role: "Principal Broker & Founder",
    bio: "With over 20 years in the Oregon real estate market, James leads Summit Estates with a vision for excellence and community growth.",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "t2",
    name: "Sarah Jenkins",
    role: "Director of Property Management",
    bio: "Sarah ensures every property under our care is maintained to the highest standards, focusing on owner peace of mind.",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "t3",
    name: "Michael Chen",
    role: "Senior Investment Advisor",
    bio: "Michael helps our clients build robust real estate portfolios through data-driven insights and local market expertise.",
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80"
  }
];
export const FAQ_DATA: FAQItem[] = [
  {
    question: "What areas of Southern Oregon do you serve?",
    answer: "We primarily serve the Rogue Valley, including Medford, Ashland, Jacksonville, Grants Pass, and Central Point."
  },
  {
    question: "How do you screen potential tenants?",
    answer: "Our screening process includes comprehensive credit checks, criminal background checks, employment verification, and previous rental history reviews."
  },
  {
    question: "What are your management fees?",
    answer: "Our fees are competitive and based on the type and number of properties. Contact us for a personalized quote tailored to your portfolio."
  }
];
export const LEGAL_CONTENT = {
  privacy: "At Summit Estates, we take your privacy seriously. We collect only the information necessary to provide our services and never sell your data to third parties. Our systems are secured with industry-standard encryption to protect your personal and financial information.",
  terms: "By using our website and services, you agree to comply with all local and state real estate regulations. All listings are subject to availability and price changes without notice. Summit Estates is an Equal Housing Opportunity provider."
};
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