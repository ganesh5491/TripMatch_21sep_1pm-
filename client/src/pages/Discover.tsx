import { useState } from "react";
import MapPlaceholder from "@/components/MapPlaceholder";
import UserProfileCard from "@/components/UserProfileCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Filter, 
  Search, 
  MapPin,
  Calendar,
  Users,
  SlidersHorizontal
} from "lucide-react";

export default function Discover() {
  const [searchLocation, setSearchLocation] = useState("");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  // Mock data for map markers
  const mapMarkers = [
    {
      id: "marker-1",
      latitude: 40.7128,
      longitude: -74.0060,
      user: {
        id: "user-1",
        name: "Jessica Park",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face",
        age: 24
      },
      destination: "Central Park, NYC",
      tripType: "Photography",
      dates: "Mar 15-18"
    },
    {
      id: "marker-2", 
      latitude: 40.7589,
      longitude: -73.9851,
      user: {
        id: "user-2",
        name: "Mike Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        age: 28
      },
      destination: "Times Square",
      tripType: "Food Tour",
      dates: "Mar 20-22"
    },
    {
      id: "marker-3",
      latitude: 40.6892,
      longitude: -74.0445,
      user: {
        id: "user-3",
        name: "Anna Wilson", 
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        age: 26
      },
      destination: "Statue of Liberty",
      tripType: "Sightseeing", 
      dates: "Mar 25-27"
    }
  ];

  // Mock nearby travelers
  const nearbyTravelers = [
    {
      id: "user-4",
      name: "Sophie Miller",
      age: 25,
      location: "2.3 km away",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=300&h=300&fit=crop&crop=face",
      bio: "Adventure photographer seeking fellow explorers for epic journeys! Always ready for spontaneous adventures.",
      interests: ["Photography", "Hiking", "Adventure", "Nature"],
      rating: 4.9,
      reviewCount: 24,
      tripsCompleted: 12,
      isVerified: true,
      isOnline: true,
      photos: [
        "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=300&h=400&fit=crop&crop=face"
      ],
      compatibility: 92
    },
    {
      id: "user-5", 
      name: "David Kim",
      age: 29,
      location: "1.8 km away",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Digital nomad exploring the city. Love trying new restaurants and co-working with fellow travelers.",
      interests: ["Food", "Work", "Culture", "City"],
      rating: 4.7,
      reviewCount: 18,
      tripsCompleted: 8,
      isVerified: true,
      isOnline: false,
      photos: [
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=400&fit=crop&crop=face"
      ],
      compatibility: 85
    }
  ];

  const filterOptions = [
    { label: "This Week", value: "week" },
    { label: "Photography", value: "photo" },
    { label: "Adventure", value: "adventure" },
    { label: "Food Tours", value: "food" },
    { label: "Verified Only", value: "verified" }
  ];

  const handleSearch = () => {
    console.log("Searching location:", searchLocation);
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
    console.log("Filter toggled:", filter);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Discover Travelers</h1>
          <p className="text-xl text-muted-foreground">
            Find amazing travel companions near your destination
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Location Search */}
                <div className="flex-1">
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search destinations or locations..."
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="pl-10"
                      data-testid="input-location-search"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <Button onClick={handleSearch} className="lg:w-auto w-full" data-testid="button-search-location">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>

                {/* Filter Button */}
                <Button variant="outline" className="lg:w-auto w-full" data-testid="button-open-filters">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </div>

              {/* Quick Filters */}
              <div className="flex flex-wrap gap-2 mt-4">
                {filterOptions.map((filter) => (
                  <Badge
                    key={filter.value}
                    variant={activeFilters.includes(filter.value) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleFilter(filter.value)}
                  >
                    {filter.label}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <MapPlaceholder markers={mapMarkers} />
          </div>

          {/* Sidebar - Nearby Travelers */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Nearby Travelers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {nearbyTravelers.map((traveler) => (
                  <div key={traveler.id} className="border-b border-border last:border-0 pb-4 last:pb-0">
                    <UserProfileCard {...traveler} />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Area Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Travelers</span>
                  <span className="font-semibold">127</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Ongoing Trips</span>
                  <span className="font-semibold">23</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">New This Week</span>
                  <span className="font-semibold">15</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}