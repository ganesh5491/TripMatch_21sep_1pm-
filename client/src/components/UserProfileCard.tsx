import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MapPin, 
  Star, 
  Heart, 
  MessageCircle,
  Shield,
  Camera,
  Users,
  Calendar
} from "lucide-react";

interface UserProfileCardProps {
  id: string;
  name: string;
  age: number;
  location: string;
  avatar: string;
  bio: string;
  interests: string[];
  rating: number;
  reviewCount: number;
  tripsCompleted: number;
  isVerified: boolean;
  isOnline: boolean;
  photos: string[];
  compatibility?: number;
}

export default function UserProfileCard({
  id,
  name,
  age,
  location,
  avatar,
  bio,
  interests,
  rating,
  reviewCount,
  tripsCompleted,
  isVerified,
  isOnline,
  photos,
  compatibility
}: UserProfileCardProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  const handleLike = () => {
    console.log(`Liked user ${id}`);
  };

  const handleMessage = () => {
    console.log(`Messaging user ${id}`);
  };

  const handleViewProfile = () => {
    console.log(`Viewing full profile for user ${id}`);
  };

  return (
    <Card className="hover-elevate overflow-hidden group cursor-pointer max-w-sm mx-auto">
      <CardHeader className="p-0 relative">
        {/* Profile Photo Carousel */}
        <div className="relative h-64 overflow-hidden">
          <img 
            src={photos[currentPhotoIndex] || avatar} 
            alt={`${name}'s photo`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          
          {/* Online Status */}
          {isOnline && (
            <div className="absolute top-3 left-3">
              <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs">
                <div className="w-2 h-2 bg-white rounded-full"></div>
                Online
              </div>
            </div>
          )}

          {/* Verification Badge */}
          {isVerified && (
            <div className="absolute top-3 right-3">
              <div className="bg-blue-500 text-white p-1 rounded-full">
                <Shield className="h-4 w-4" />
              </div>
            </div>
          )}

          {/* Compatibility Score */}
          {compatibility && (
            <div className="absolute bottom-3 left-3">
              <Badge variant="secondary" className="bg-white/90 text-gray-900">
                {compatibility}% Match
              </Badge>
            </div>
          )}

          {/* Photo Navigation Dots */}
          {photos.length > 1 && (
            <div className="absolute bottom-3 right-3 flex gap-1">
              {photos.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentPhotoIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentPhotoIndex(index);
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="space-y-3">
          {/* Basic Info */}
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-xl">{name}, {age}</h3>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{location}</span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-muted-foreground line-clamp-3">
            {bio}
          </p>

          {/* Interests */}
          <div className="flex flex-wrap gap-1">
            {interests.slice(0, 4).map((interest) => (
              <Badge key={interest} variant="outline" className="text-xs">
                {interest}
              </Badge>
            ))}
            {interests.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{interests.length - 4}
              </Badge>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{rating} ({reviewCount})</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{tripsCompleted} trips</span>
              </div>
              <div className="flex items-center gap-1">
                <Camera className="h-4 w-4" />
                <span>{photos.length}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation();
                handleMessage();
              }}
              data-testid={`button-message-user-${id}`}
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Message
            </Button>
            <Button
              size="sm"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation();
                handleLike();
              }}
              data-testid={`button-like-user-${id}`}
            >
              <Heart className="h-4 w-4 mr-2" />
              Connect
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="w-full"
            onClick={handleViewProfile}
            data-testid={`button-view-profile-${id}`}
          >
            View Full Profile
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}