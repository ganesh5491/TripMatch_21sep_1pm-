import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Heart, 
  X, 
  MapPin, 
  Calendar,
  Users,
  Star,
  Info,
  Undo
} from "lucide-react";

interface MatchUser {
  id: string;
  name: string;
  age: number;
  location: string;
  photos: string[];
  bio: string;
  interests: string[];
  destination: string;
  travelDates: string;
  rating: number;
  compatibility: number;
  mutualFriends?: number;
}

interface MatchInterfaceProps {
  users: MatchUser[];
  onMatch: (userId: string) => void;
  onPass: (userId: string) => void;
}

export default function MatchInterface({ users, onMatch, onPass }: MatchInterfaceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [recentActions, setRecentActions] = useState<Array<{ userId: string; action: 'match' | 'pass' }>>([]);
  
  const currentUser = users[currentIndex];

  if (!currentUser) {
    return (
      <Card className="h-[600px] flex items-center justify-center">
        <CardContent className="text-center">
          <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No More Travelers</h3>
          <p className="text-muted-foreground">Check back later for new potential matches!</p>
        </CardContent>
      </Card>
    );
  }

  const handleMatch = () => {
    console.log("Matched with:", currentUser.name);
    onMatch(currentUser.id);
    setRecentActions(prev => [...prev, { userId: currentUser.id, action: 'match' }]);
    setCurrentIndex(prev => prev + 1);
  };

  const handlePass = () => {
    console.log("Passed on:", currentUser.name);
    onPass(currentUser.id);
    setRecentActions(prev => [...prev, { userId: currentUser.id, action: 'pass' }]);
    setCurrentIndex(prev => prev + 1);
  };

  const handleUndo = () => {
    if (recentActions.length > 0 && currentIndex > 0) {
      console.log("Undoing last action");
      setRecentActions(prev => prev.slice(0, -1));
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="max-w-sm mx-auto space-y-4">
      {/* Match Card */}
      <Card className="relative overflow-hidden h-[600px]">
        <div className="absolute inset-0">
          <img 
            src={currentUser.photos[0]} 
            alt={`${currentUser.name}'s photo`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80" />
        </div>

        {/* Compatibility Badge */}
        <div className="absolute top-4 left-4 z-10">
          <Badge className="bg-green-500 text-white">
            {currentUser.compatibility}% Match
          </Badge>
        </div>

        {/* Content Overlay */}
        <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
          <div className="space-y-4">
            {/* Basic Info */}
            <div>
              <h2 className="text-3xl font-bold">{currentUser.name}, {currentUser.age}</h2>
              <div className="flex items-center gap-1 mt-1 opacity-90">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{currentUser.location}</span>
              </div>
            </div>

            {/* Travel Info */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">Going to: {currentUser.destination}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span className="text-sm">{currentUser.travelDates}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm">{currentUser.rating} rating</span>
                {currentUser.mutualFriends && (
                  <>
                    <Users className="h-4 w-4 ml-2" />
                    <span className="text-sm">{currentUser.mutualFriends} mutual connections</span>
                  </>
                )}
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm opacity-90 line-clamp-3">
              {currentUser.bio}
            </p>

            {/* Interests */}
            <div className="flex flex-wrap gap-2">
              {currentUser.interests.slice(0, 4).map((interest) => (
                <Badge key={interest} variant="secondary" className="bg-white/20 text-white border-white/30">
                  {interest}
                </Badge>
              ))}
              {currentUser.interests.length > 4 && (
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  +{currentUser.interests.length - 4}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>

        {/* Photo Indicators */}
        {currentUser.photos.length > 1 && (
          <div className="absolute top-4 right-4 flex gap-1 z-10">
            {currentUser.photos.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === 0 ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-6">
        <Button
          variant="outline"
          size="icon"
          className="h-14 w-14 rounded-full border-2"
          onClick={handlePass}
          data-testid="button-pass"
        >
          <X className="h-6 w-6 text-red-500" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="h-12 w-12 rounded-full"
          onClick={handleUndo}
          disabled={recentActions.length === 0}
          data-testid="button-undo"
        >
          <Undo className="h-5 w-5" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-14 w-14 rounded-full border-2"
          onClick={handleMatch}
          data-testid="button-match"
        >
          <Heart className="h-6 w-6 text-green-500" />
        </Button>
      </div>

      {/* Info Button */}
      <div className="text-center">
        <Button variant="ghost" size="sm" data-testid="button-more-info">
          <Info className="h-4 w-4 mr-2" />
          View Full Profile
        </Button>
      </div>

      {/* Progress Indicator */}
      <div className="text-center text-sm text-muted-foreground">
        {currentIndex + 1} of {users.length} travelers
      </div>
    </div>
  );
}