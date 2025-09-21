import { useState } from "react";
import TripCard from "@/components/TripCard";
import TripPlanner from "@/components/TripPlanner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, 
  Calendar,
  MapPin,
  Users,
  Clock,
  Star,
  Settings,
  Filter
} from "lucide-react";
import beachImage from "@assets/generated_images/Tropical_beach_destination_ec483f81.png";
import mountainImage from "@assets/generated_images/Mountain_hiking_adventure_0b27c1aa.png";
import cityImage from "@assets/generated_images/Urban_city_travel_destination_9491084a.png";

export default function MyTrips() {
  const [selectedTrip, setSelectedTrip] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("active");

  // Mock user trips data
  const activeTrips = [
    {
      id: "trip-1",
      title: "Paradise Beach Adventure",
      destination: "Maldives, Indian Ocean",
      image: beachImage,
      startDate: "Mar 15, 2024",
      endDate: "Mar 22, 2024",
      organizer: {
        name: "You",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
        rating: 4.8
      },
      participants: 3,
      maxParticipants: 6,
      price: "$1,200/person",
      tags: ["Beach", "Snorkeling", "Photography", "Relaxation"],
      description: "Join us for an amazing week in paradise! We'll explore pristine beaches, enjoy world-class snorkeling, and capture stunning sunsets together.",
      status: "confirmed",
      role: "organizer"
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
      description: "Experience breathtaking alpine scenery on this challenging yet rewarding hiking adventure through the Swiss Alps.",
      status: "pending",
      role: "participant"
    }
  ];

  const pastTrips = [
    {
      id: "trip-3",
      title: "Urban Food Discovery",
      destination: "Tokyo, Japan",
      image: cityImage,
      startDate: "Feb 5, 2024", 
      endDate: "Feb 12, 2024",
      organizer: {
        name: "Yuki Tanaka",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        rating: 4.7
      },
      participants: 6,
      maxParticipants: 6,
      price: "$950/person",
      tags: ["Food", "Culture", "City", "Markets"],
      description: "Discovered Tokyo's incredible food scene with a local guide. From street food to Michelin-starred restaurants, we tasted it all!",
      status: "completed",
      role: "participant",
      rating: 5
    }
  ];

  const savedTrips = [
    {
      id: "trip-4",
      title: "Safari Wildlife Adventure",
      destination: "Kenya, Africa",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
      startDate: "Jul 20, 2024",
      endDate: "Jul 30, 2024", 
      organizer: {
        name: "James Wilson",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        rating: 4.8
      },
      participants: 2,
      maxParticipants: 8,
      price: "$2,100/person",
      tags: ["Safari", "Wildlife", "Photography", "Adventure"],
      description: "Experience the Great Migration and witness incredible wildlife in their natural habitat. Perfect for photography enthusiasts!"
    }
  ];

  // Mock trip planner data
  const tripPlannerParticipants = [
    {
      id: "user-1",
      name: "You",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "user-2",
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: "user-3",
      name: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const handleCreateTrip = () => {
    console.log("Creating new trip");
  };

  const handlePlanTrip = (tripId: string) => {
    setSelectedTrip(tripId);
    console.log("Planning trip:", tripId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed": return "bg-green-500";
      case "pending": return "bg-yellow-500";
      case "completed": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const renderTripCards = (trips: any[], showStatus = false, showRating = false) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {trips.map((trip) => (
        <div key={trip.id} className="relative">
          <TripCard {...trip} />
          
          {/* Status Badge */}
          {showStatus && trip.status && (
            <div className="absolute top-4 left-4 z-10">
              <Badge className={`${getStatusColor(trip.status)} text-white`}>
                {trip.status}
              </Badge>
            </div>
          )}

          {/* Rating for completed trips */}
          {showRating && trip.rating && (
            <div className="absolute top-4 right-16 z-10">
              <Badge className="bg-white/90 text-gray-900">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                {trip.rating}
              </Badge>
            </div>
          )}

          {/* Action Button for organizer */}
          {trip.role === "organizer" && trip.status !== "completed" && (
            <div className="absolute bottom-4 right-4 z-10">
              <Button 
                size="sm"
                onClick={() => handlePlanTrip(trip.id)}
                data-testid={`button-plan-${trip.id}`}
              >
                <Calendar className="h-4 w-4 mr-2" />
                Plan Trip
              </Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  if (selectedTrip) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Button */}
          <div className="mb-6">
            <Button 
              variant="outline" 
              onClick={() => setSelectedTrip(null)}
              data-testid="button-back-to-trips"
            >
              ← Back to My Trips
            </Button>
          </div>

          <TripPlanner
            tripTitle="Paradise Beach Adventure"
            destination="Maldives, Indian Ocean"
            startDate="March 15, 2024"
            endDate="March 22, 2024"
            participants={tripPlannerParticipants}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Trips</h1>
            <p className="text-xl text-muted-foreground">
              Manage your travel adventures and memories
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="outline" data-testid="button-filters">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <Button onClick={handleCreateTrip} data-testid="button-create-trip">
              <Plus className="h-4 w-4 mr-2" />
              Create Trip
            </Button>
          </div>
        </div>

        {/* Trip Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">2</p>
                  <p className="text-sm text-muted-foreground">Active Trips</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-500/10 p-3 rounded-full">
                  <Clock className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">1</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500/10 p-3 rounded-full">
                  <Users className="h-6 w-6 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">15</p>
                  <p className="text-sm text-muted-foreground">Travel Companions</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-yellow-500/10 p-3 rounded-full">
                  <Star className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">4.8</p>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trip Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="active" data-testid="tab-active-trips">Active Trips</TabsTrigger>
            <TabsTrigger value="past" data-testid="tab-past-trips">Past Trips</TabsTrigger>
            <TabsTrigger value="saved" data-testid="tab-saved-trips">Saved Trips</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Upcoming Adventures</h2>
              <Badge variant="secondary">
                {activeTrips.length} trips
              </Badge>
            </div>
            {renderTripCards(activeTrips, true)}
          </TabsContent>

          <TabsContent value="past" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Travel Memories</h2>
              <Badge variant="secondary">
                {pastTrips.length} trips
              </Badge>
            </div>
            {renderTripCards(pastTrips, false, true)}
          </TabsContent>

          <TabsContent value="saved" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Saved for Later</h2>
              <Badge variant="secondary">
                {savedTrips.length} trips
              </Badge>
            </div>
            {renderTripCards(savedTrips)}
          </TabsContent>
        </Tabs>

        {/* Empty State */}
        {activeTab === "active" && activeTrips.length === 0 && (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Active Trips</h3>
            <p className="text-muted-foreground mb-6">
              Start planning your next adventure or join an existing trip
            </p>
            <div className="flex items-center gap-4 justify-center">
              <Button onClick={handleCreateTrip}>
                <Plus className="h-4 w-4 mr-2" />
                Create New Trip
              </Button>
              <Button variant="outline">
                <MapPin className="h-4 w-4 mr-2" />
                Browse Trips
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}