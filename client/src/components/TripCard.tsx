import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MapPin, 
  Calendar, 
  Users, 
  Heart, 
  MessageCircle,
  Star
} from "lucide-react";

interface TripCardProps {
  id: string;
  title: string;
  destination: string;
  image: string;
  startDate: string;
  endDate: string;
  organizer: {
    name: string;
    avatar: string;
    rating: number;
  };
  participants: number;
  maxParticipants: number;
  price: string;
  tags: string[];
  description: string;
  isLiked?: boolean;
}

export default function TripCard({ 
  id,
  title,
  destination,
  image,
  startDate,
  endDate,
  organizer,
  participants,
  maxParticipants,
  price,
  tags,
  description,
  isLiked = false
}: TripCardProps) {
  const [liked, setLiked] = useState(isLiked);

  const handleLike = () => {
    setLiked(!liked);
    console.log(`Trip ${id} ${!liked ? 'liked' : 'unliked'}`);
  };

  const handleJoinTrip = () => {
    console.log(`Joining trip ${id}`);
  };

  const handleMessage = () => {
    console.log(`Messaging organizer for trip ${id}`);
  };

  return (
    <Card className="hover-elevate overflow-hidden group cursor-pointer">
      <CardHeader className="p-0 relative">
        {/* Trip Image */}
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          
          {/* Like Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-700"
            onClick={(e) => {
              e.stopPropagation();
              handleLike();
            }}
            data-testid={`button-like-trip-${id}`}
          >
            <Heart className={`h-4 w-4 ${liked ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>

          {/* Price Badge */}
          <div className="absolute bottom-3 left-3">
            <Badge variant="secondary" className="bg-white/90 text-gray-900">
              {price}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        {/* Trip Info */}
        <div className="space-y-3">
          {/* Title and Destination */}
          <div>
            <h3 className="font-semibold text-lg leading-tight">{title}</h3>
            <div className="flex items-center gap-1 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{destination}</span>
            </div>
          </div>

          {/* Dates */}
          <div className="flex items-center gap-1 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm">{startDate} - {endDate}</span>
          </div>

          {/* Participants */}
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" />
            <span className="text-sm">{participants}/{maxParticipants} travelers</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{tags.length - 3}
              </Badge>
            )}
          </div>

          {/* Description */}
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>

          {/* Organizer */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={organizer.avatar} alt={organizer.name} />
                <AvatarFallback>{organizer.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{organizer.name}</p>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs text-muted-foreground">{organizer.rating}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleMessage();
                }}
                data-testid={`button-message-${id}`}
              >
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleJoinTrip();
                }}
                data-testid={`button-join-trip-${id}`}
              >
                Join Trip
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}