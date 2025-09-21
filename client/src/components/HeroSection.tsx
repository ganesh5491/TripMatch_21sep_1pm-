import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar, Users } from "lucide-react";
import heroImage from "@assets/generated_images/Travel_hero_group_adventure_36d1c6e2.png";

export default function HeroSection() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    console.log("Searching for:", searchTerm);
  };

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Find Your Perfect
              <span className="block text-gradient-primary">Travel Companion</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Connect with solo travelers, adventure seekers, and explore the world together
            </p>
          </div>

          {/* Search Bar */}
          <div className="bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-xl max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 text-lg"
                  data-testid="input-destination-search"
                />
              </div>
              <Button 
                onClick={handleSearch}
                size="lg" 
                className="h-12 px-8 text-lg"
                data-testid="button-search-destinations"
              >
                <Search className="h-5 w-5 mr-2" />
                Explore
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-5 w-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-gray-900">50K+</span>
                </div>
                <p className="text-sm text-gray-600">Active Travelers</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <MapPin className="h-5 w-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-gray-900">180+</span>
                </div>
                <p className="text-sm text-gray-600">Countries</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Calendar className="h-5 w-5 text-primary mr-1" />
                  <span className="text-2xl font-bold text-gray-900">1M+</span>
                </div>
                <p className="text-sm text-gray-600">Trips Planned</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" size="lg" className="bg-white/90 hover:bg-white text-gray-900 border-white/20">
              Join as Traveler
            </Button>
            <Button variant="outline" size="lg" className="bg-transparent hover:bg-white/10 text-white border-white/30">
              Browse Destinations
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}