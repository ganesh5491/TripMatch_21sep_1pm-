import { useState } from "react";
import MatchInterface from "@/components/MatchInterface";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Heart, 
  Users, 
  MapPin,
  Calendar,
  Star,
  MessageCircle,
  Settings,
  Zap
} from "lucide-react";

export default function Match() {
  const [matches, setMatches] = useState<Array<{ userId: string; userName: string; timestamp: string }>>([]);

  // Mock users for matching
  const matchUsers = [
    {
      id: "user-1",
      name: "Sophie Miller",
      age: 25,
      location: "London, UK",
      photos: [
        "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=400&h=600&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop"
      ],
      bio: "Adventure photographer seeking fellow explorers for epic journeys! Love capturing sunrise moments and hidden waterfalls. Always ready for spontaneous adventures and meeting amazing people along the way.",
      interests: ["Photography", "Hiking", "Sunrise", "Waterfalls", "Adventure", "Nature"],
      destination: "Iceland",
      travelDates: "April 15-25, 2024",
      rating: 4.9,
      compatibility: 92,
      mutualFriends: 3
    },
    {
      id: "user-2",
      name: "Marco Rodriguez", 
      age: 28,
      location: "Barcelona, Spain",
      photos: [
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face",
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop"
      ],
      bio: "Foodie and culture enthusiast looking for travel buddies to explore local cuisines and hidden gems. Love street food markets, cooking classes, and learning about different cultures through food.",
      interests: ["Food", "Culture", "Cooking", "Markets", "History"],
      destination: "Tokyo, Japan",
      travelDates: "May 1-14, 2024", 
      rating: 4.7,
      compatibility: 85
    },
    {
      id: "user-3",
      name: "Aria Johnson",
      age: 23,
      location: "Toronto, Canada", 
      photos: [
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=600&fit=crop&crop=face"
      ],
      bio: "Beach lover and yoga enthusiast seeking zen travel companions. Looking for peaceful destinations where we can practice yoga, meditate, and enjoy beautiful sunsets together.",
      interests: ["Yoga", "Meditation", "Beach", "Sunsets", "Wellness"],
      destination: "Bali, Indonesia",
      travelDates: "June 10-24, 2024",
      rating: 4.8,
      compatibility: 78,
      mutualFriends: 1
    }
  ];

  // Mock recent matches
  const recentMatches = [
    {
      id: "match-1",
      user: {
        name: "Emma Rodriguez",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
        age: 26,
        location: "Barcelona, Spain"
      },
      destination: "Maldives",
      matchedAt: "2 hours ago"
    },
    {
      id: "match-2", 
      user: {
        name: "David Kim",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        age: 29,
        location: "Seoul, Korea"
      },
      destination: "Swiss Alps",
      matchedAt: "1 day ago"
    }
  ];

  const handleMatch = (userId: string) => {
    const user = matchUsers.find(u => u.id === userId);
    if (user) {
      const newMatch = {
        userId,
        userName: user.name,
        timestamp: new Date().toLocaleString()
      };
      setMatches(prev => [newMatch, ...prev]);
      console.log("New match created:", newMatch);
    }
  };

  const handlePass = (userId: string) => {
    const user = matchUsers.find(u => u.id === userId);
    console.log("Passed on:", user?.name);
  };

  const handleStartChat = (matchId: string) => {
    console.log("Starting chat with match:", matchId);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Find Your Match</h1>
          <p className="text-xl text-muted-foreground">
            Discover travelers who share your destinations and interests
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Matching Interface */}
          <div className="lg:col-span-2">
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h2 className="text-2xl font-semibold">Smart Matching</h2>
                  <p className="text-muted-foreground">Swipe right to connect, left to pass</p>
                </div>
              </div>
            </div>

            <MatchInterface 
              users={matchUsers}
              onMatch={handleMatch}
              onPass={handlePass}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Matches */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5" />
                  Recent Matches
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentMatches.map((match) => (
                  <div key={match.id} className="flex items-center gap-3 p-3 rounded-lg border border-border hover-elevate">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={match.user.avatar} alt={match.user.name} />
                      <AvatarFallback>{match.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h4 className="font-semibold">{match.user.name}, {match.user.age}</h4>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{match.destination}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{match.matchedAt}</p>
                    </div>
                    <Button 
                      size="sm" 
                      onClick={() => handleStartChat(match.id)}
                      data-testid={`button-chat-${match.id}`}
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                ))}

                {recentMatches.length === 0 && (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No matches yet</p>
                    <p className="text-sm text-muted-foreground">Start swiping to find your travel companions!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Match Preferences */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  Match Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Age Range</label>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>18 - 35 years</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Travel Style</label>
                  <div className="flex flex-wrap gap-1">
                    <Badge variant="outline">Adventure</Badge>
                    <Badge variant="outline">Photography</Badge>
                    <Badge variant="outline">Cultural</Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Distance</label>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>Within 50 km</span>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full" data-testid="button-edit-preferences">
                  Edit Preferences
                </Button>
              </CardContent>
            </Card>

            {/* Match Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Profile Views</span>
                  <span className="font-semibold">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Matches This Week</span>
                  <span className="font-semibold">{matches.length + recentMatches.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Response Rate</span>
                  <span className="font-semibold">92%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}