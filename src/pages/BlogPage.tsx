import React, { useState } from 'react';
import { BLOG_POSTS, BlogPost } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Calendar, User, ArrowRight } from 'lucide-react';
export function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-12 lg:py-16">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-forest-900">Insights & News</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay informed with the latest trends, guides, and updates from the Southern Oregon real estate market.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Card 
              key={post.id} 
              className="group cursor-pointer overflow-hidden border-none shadow-soft hover:shadow-xl transition-all duration-300"
              onClick={() => setSelectedPost(post)}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                />
                <Badge className="absolute top-4 left-4 bg-forest-900 text-sand-500">
                  {post.category}
                </Badge>
              </div>
              <CardHeader className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="h-3 w-3" /> {post.author}
                  </span>
                </div>
                <CardTitle className="text-xl font-bold text-forest-900 group-hover:text-forest-700 transition-colors">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-6 pb-6">
                <p className="text-muted-foreground line-clamp-3 mb-4">
                  {post.excerpt}
                </p>
                <Button variant="link" className="p-0 h-auto text-forest-900 font-bold group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <Dialog open={!!selectedPost} onOpenChange={(open) => !open && setSelectedPost(null)}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            {selectedPost && (
              <div className="space-y-6">
                <div className="aspect-video rounded-xl overflow-hidden">
                  <img
                    src={selectedPost.imageUrl}
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <DialogHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-forest-900 border-forest-900">
                      {selectedPost.category}
                    </Badge>
                    <span className="text-sm text-muted-foreground">• {selectedPost.date}</span>
                  </div>
                  <DialogTitle className="text-3xl font-bold text-forest-900">
                    {selectedPost.title}
                  </DialogTitle>
                  <div className="flex items-center gap-2 pt-2 text-sm font-medium text-forest-700">
                    <User className="h-4 w-4" /> By {selectedPost.author}
                  </div>
                </DialogHeader>
                <div className="prose prose-forest max-w-none">
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {selectedPost.content}
                  </p>
                  <p className="text-muted-foreground mt-4">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}