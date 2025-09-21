import HeroSection from "@/components/HeroSection";
import TripCard from "@/components/TripCard";
import UserProfileCard from "@/components/UserProfileCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  MapPin, 
  Users, 
  Shield,
  Zap,
  Heart,
  MessageCircle,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { Link } from "wouter";
import beachImage from "@assets/generated_images/Tropical_beach_destination_ec483f81.png";
import mountainImage from "@assets/generated_images/Mountain_hiking_adventure_0b27c1aa.png";
import cityImage from "@assets/generated_images/Urban_city_travel_destination_9491084a.png";

export default function Home() {
  // Mock trending trips data
  const trendingTrips = [
    {
      id: "trip-1",
      title: "Paradise Beach Adventure",
      destination: "Maldives, Indian Ocean",
      image: beachImage,
      startDate: "Mar 15, 2024",
      endDate: "Mar 22, 2024",
      organizer: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face",
        rating: 4.8
      },
      participants: 3,
      maxParticipants: 6,
      price: "$1,200/person",
      tags: ["Beach", "Snorkeling", "Photography", "Relaxation"],
      description: "Join us for an amazing week in paradise! We'll explore pristine beaches, enjoy world-class snorkeling, and capture stunning sunsets together."
    },
    {
      id: "trip-2", 
      title: "Mountain Hiking Expedition",
      destination: "Swiss Alps, Switzerland",
      image: mountainImage,
      startDate: "Apr 10, 2024",
      endDate: "Apr 17, 2024",
      organizer: {
        name: "Marco Rodriguez",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        rating: 4.9
      },
      participants: 5,
      maxParticipants: 8,
      price: "$850/person",
      tags: ["Hiking", "Mountains", "Adventure", "Photography"],
      description: "Experience breathtaking alpine scenery on this challenging yet rewarding hiking adventure through the Swiss Alps."
    },
    {
      id: "trip-3",
      title: "Urban Food Discovery",
      destination: "Tokyo, Japan", 
      image: cityImage,
      startDate: "May 5, 2024",
      endDate: "May 12, 2024",
      organizer: {
        name: "Yuki Tanaka",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        rating: 4.7
      },
      participants: 2,
      maxParticipants: 6,
      price: "$950/person",
      tags: ["Food", "Culture", "City", "Markets"],
      description: "Discover Tokyo's incredible food scene with a local guide. From street food to Michelin-starred restaurants, we'll taste it all!"
    }
  ];

  // Mock recommended travelers
  const recommendedTravelers = [
    {
      id: "user-1",
      name: "Emma Rodriguez",
      age: 26,
      location: "Barcelona, Spain",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Adventure seeker and photography enthusiast 📸 Love exploring hidden gems and meeting fellow travelers.",
      interests: ["Photography", "Hiking", "Beach", "Food"],
      rating: 4.9,
      reviewCount: 24,
      tripsCompleted: 12,
      isVerified: true,
      isOnline: true,
      photos: [
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&crop=face"
      ],
      compatibility: 87
    },
    {
      id: "user-2",
      name: "Alex Chen",
      age: 24,
      location: "Singapore",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Digital nomad exploring Southeast Asia. Always looking for co-working buddies and adventure companions!",
      interests: ["Work", "Culture", "Food", "Tech"],
      rating: 4.8,
      reviewCount: 18,
      tripsCompleted: 8,
      isVerified: true,
      isOnline: false,
      photos: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face"
      ],
      compatibility: 92
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Trending Trips Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Trending Adventures</h2>
              <p className="text-muted-foreground">Join popular trips happening soon</p>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <Link href="/trips">
                <Button variant="outline" data-testid="button-view-all-trips">
                  View All Trips
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingTrips.map((trip) => (
              <TripCard key={trip.id} {...trip} />
            ))}
          </div>
        </section>

        {/* Recommended Travelers Section */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Your Perfect Matches</h2>
              <p className="text-muted-foreground">Connect with travelers who share your interests</p>
            </div>
            <Link href="/match">
              <Button data-testid="button-view-matches">
                Start Matching
                <Heart className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            {recommendedTravelers.map((traveler) => (
              <UserProfileCard key={traveler.id} {...traveler} />
            ))}
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose TripMatch?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The safest and most fun way to find your perfect travel companions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Verified Travelers</h3>
                <p className="text-muted-foreground">
                  All users are verified with ID checks and reviews for your safety and peace of mind.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Smart Matching</h3>
                <p className="text-muted-foreground">
                  Our AI matches you with compatible travelers based on interests, destinations, and dates.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <div className="bg-primary/10 p-3 rounded-full w-fit mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Real-time Chat</h3>
                <p className="text-muted-foreground">
                  Plan your adventures together with instant messaging and group planning tools.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Safety & Trust Section */}
        <section className="mb-16">
          <Card className="bg-gradient-primary text-white p-8">
            <div className="text-center max-w-3xl mx-auto">
              <div className="bg-white/20 p-4 rounded-full w-fit mx-auto mb-6">
                <Shield className="h-12 w-12" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Your Safety is Our Priority</h2>
              <p className="text-xl opacity-90 mb-6">
                Travel with confidence knowing we have 24/7 support, emergency assistance, and comprehensive safety features built into every trip.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <Badge className="bg-white/20 text-white border-white/30">
                  24/7 Support
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  Emergency Assistance
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  Verified Reviews
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  Safe Messaging
                </Badge>
              </div>
              <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30">
                Learn More About Safety
              </Button>
            </div>
          </Card>
        </section>

        {/* Statistics Section */}
        <section className="text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <p className="text-muted-foreground">Active Travelers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">180+</div>
              <p className="text-muted-foreground">Countries</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <p className="text-muted-foreground">Trips Planned</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">4.9</div>
              <div className="flex items-center justify-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <p className="text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}