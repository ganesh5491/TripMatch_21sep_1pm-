import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Shield,
  Heart
} from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup");
  };

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="text-gradient-primary font-bold text-2xl">
                TripMatch
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Connect with fellow travelers, explore amazing destinations, and create unforgettable memories together. Your next adventure is just a match away.
              </p>
              <div className="flex space-x-3">
                <Button variant="ghost" size="icon" data-testid="social-facebook">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" data-testid="social-twitter">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" data-testid="social-instagram">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" data-testid="social-linkedin">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h3 className="font-semibold">Explore</h3>
              <div className="space-y-2 text-sm">
                <Link href="/discover" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Discover Travelers
                </Link>
                <Link href="/trips" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Browse Trips
                </Link>
                <Link href="/destinations" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Popular Destinations
                </Link>
                <Link href="/experiences" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Travel Experiences
                </Link>
                <Link href="/blog" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Travel Blog
                </Link>
              </div>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h3 className="font-semibold">Support</h3>
              <div className="space-y-2 text-sm">
                <Link href="/help" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Help Center
                </Link>
                <Link href="/safety" className="block text-muted-foreground hover:text-foreground transition-colors">
                  <div className="flex items-center gap-2">
                    <Shield className="h-3 w-3" />
                    Safety Guidelines
                  </div>
                </Link>
                <Link href="/contact" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Contact Us
                </Link>
                <Link href="/community" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Community Guidelines
                </Link>
                <Link href="/trust-safety" className="block text-muted-foreground hover:text-foreground transition-colors">
                  Trust & Safety
                </Link>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-4">
              <h3 className="font-semibold">Stay Connected</h3>
              <p className="text-sm text-muted-foreground">
                Get travel tips, destination guides, and exclusive offers delivered to your inbox.
              </p>
              <form onSubmit={handleNewsletterSignup} className="space-y-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="text-sm"
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" size="sm" className="w-full" data-testid="button-newsletter-signup">
                  Subscribe
                </Button>
              </form>
              
              {/* Contact Info */}
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3" />
                  <span>hello@tripmatch.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Bottom Footer */}
        <div className="py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <span>© 2024 TripMatch. Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-red-500" />
            <span>for travelers worldwide.</span>
          </div>
          
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-foreground transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}