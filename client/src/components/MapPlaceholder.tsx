import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MapPin, 
  Navigation, 
  Filter,
  Users,
  Search,
  Layers
} from "lucide-react";

interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  user: {
    id: string;
    name: string;
    avatar: string;
    age: number;
  };
  destination: string;
  tripType: string;
  dates: string;
}

interface MapPlaceholderProps {
  markers?: MapMarker[];
  center?: { lat: number; lng: number };
  zoom?: number;
}

export default function MapPlaceholder({ 
  markers = [],
  center = { lat: 40.7128, lng: -74.0060 },
  zoom = 10 
}: MapPlaceholderProps) {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');

  const handleMarkerClick = (marker: MapMarker) => {
    setSelectedMarker(marker);
    console.log("Selected marker:", marker);
  };

  const handleConnect = (userId: string) => {
    console.log("Connecting with user:", userId);
    setSelectedMarker(null);
  };

  return (
    <Card className="h-[500px] relative overflow-hidden">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
        <h3 className="text-lg font-semibold">Travelers Nearby</h3>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" data-testid="button-map-filter">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setMapType(mapType === 'roadmap' ? 'satellite' : 'roadmap')}
            data-testid="button-map-type"
          >
            <Layers className="h-4 w-4 mr-2" />
            {mapType === 'roadmap' ? 'Satellite' : 'Map'}
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0 relative h-full">
        {/* Map Background - Simulated */}
        <div className={`w-full h-full ${
          mapType === 'roadmap' 
            ? 'bg-gradient-to-br from-blue-50 to-green-50' 
            : 'bg-gradient-to-br from-amber-100 to-green-200'
        } relative`}>
          
          {/* Mock Road Lines */}
          <div className="absolute inset-0">
            <svg className="w-full h-full opacity-20">
              <line x1="0%" y1="30%" x2="100%" y2="30%" stroke="gray" strokeWidth="2"/>
              <line x1="0%" y1="70%" x2="100%" y2="60%" stroke="gray" strokeWidth="2"/>
              <line x1="20%" y1="0%" x2="20%" y2="100%" stroke="gray" strokeWidth="2"/>
              <line x1="60%" y1="0%" x2="70%" y2="100%" stroke="gray" strokeWidth="2"/>
              <line x1="80%" y1="0%" x2="85%" y2="100%" stroke="gray" strokeWidth="1"/>
            </svg>
          </div>

          {/* Map Markers */}
          {markers.map((marker, index) => {
            const x = 20 + (index * 15) % 60;
            const y = 20 + (index * 20) % 50;
            
            return (
              <div
                key={marker.id}
                className="absolute transform -translate-x-1/2 -translate-y-full cursor-pointer"
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => handleMarkerClick(marker)}
              >
                <div className="relative group">
                  <div className="bg-primary text-primary-foreground p-2 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                    <MapPin className="h-5 w-5" />
                  </div>
                  {/* Marker Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-background border border-border rounded-lg p-2 shadow-lg min-w-48">
                      <div className="flex items-center gap-2 mb-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={marker.user.avatar} alt={marker.user.name} />
                          <AvatarFallback>{marker.user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{marker.user.name}, {marker.user.age}</p>
                          <p className="text-xs text-muted-foreground">{marker.destination}</p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Badge variant="outline" className="text-xs">{marker.tripType}</Badge>
                        <p className="text-xs text-muted-foreground">{marker.dates}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Center Location Marker */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-red-500 text-white p-3 rounded-full shadow-lg">
              <Navigation className="h-6 w-6" />
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2">
              <Badge className="bg-background/90 text-foreground border">
                Your Location
              </Badge>
            </div>
          </div>

          {/* Mock Search Overlay */}
          <div className="absolute top-4 left-4 right-4">
            <div className="bg-background/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
              <div className="flex items-center gap-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Search destinations or travelers...</span>
              </div>
            </div>
          </div>

          {/* Stats Overlay */}
          <div className="absolute bottom-4 left-4">
            <Card className="bg-background/95 backdrop-blur-sm">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">{markers.length} travelers nearby</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Selected Marker Popup */}
        {selectedMarker && (
          <div className="absolute inset-x-4 bottom-4 z-10">
            <Card className="bg-background border shadow-lg">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={selectedMarker.user.avatar} alt={selectedMarker.user.name} />
                      <AvatarFallback>{selectedMarker.user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{selectedMarker.user.name}, {selectedMarker.user.age}</h4>
                      <p className="text-sm text-muted-foreground">{selectedMarker.destination}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="text-xs">{selectedMarker.tripType}</Badge>
                        <span className="text-xs text-muted-foreground">{selectedMarker.dates}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setSelectedMarker(null)}
                    >
                      Close
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => handleConnect(selectedMarker.user.id)}
                      data-testid={`button-connect-${selectedMarker.user.id}`}
                    >
                      Connect
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}