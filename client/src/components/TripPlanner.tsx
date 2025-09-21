import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Calendar, 
  MapPin, 
  Plus, 
  Clock,
  Users,
  Camera,
  Car,
  Home,
  Utensils,
  GripVertical,
  X
} from "lucide-react";

interface TripActivity {
  id: string;
  time: string;
  title: string;
  location: string;
  type: 'transport' | 'accommodation' | 'activity' | 'food';
  notes?: string;
  cost?: string;
}

interface TripDay {
  date: string;
  activities: TripActivity[];
}

interface TripPlannerProps {
  tripTitle: string;
  destination: string;
  startDate: string;
  endDate: string;
  participants: Array<{ id: string; name: string; avatar: string; }>;
}

export default function TripPlanner({ 
  tripTitle,
  destination,
  startDate,
  endDate,
  participants 
}: TripPlannerProps) {
  const [days, setDays] = useState<TripDay[]>([
    {
      date: "March 15, 2024",
      activities: [
        {
          id: "act-1",
          time: "09:00",
          title: "Flight to Maldives",
          location: "Airport Departure",
          type: "transport",
          cost: "$450"
        },
        {
          id: "act-2", 
          time: "18:00",
          title: "Check-in at Resort",
          location: "Paradise Island Resort",
          type: "accommodation",
          notes: "Ocean view villa"
        },
        {
          id: "act-3",
          time: "20:00",
          title: "Welcome Dinner",
          location: "Sunset Restaurant",
          type: "food",
          cost: "$80"
        }
      ]
    },
    {
      date: "March 16, 2024",
      activities: [
        {
          id: "act-4",
          time: "08:00",
          title: "Snorkeling Adventure",
          location: "Coral Reef Bay",
          type: "activity",
          cost: "$120",
          notes: "Equipment included"
        },
        {
          id: "act-5",
          time: "14:00",
          title: "Beach Photography Session",
          location: "White Sand Beach",
          type: "activity"
        }
      ]
    }
  ]);

  const [newActivity, setNewActivity] = useState({
    time: "",
    title: "",
    location: "",
    type: "activity" as const
  });

  const getActivityIcon = (type: TripActivity['type']) => {
    switch (type) {
      case 'transport': return Car;
      case 'accommodation': return Home;
      case 'food': return Utensils;
      case 'activity': return Camera;
      default: return MapPin;
    }
  };

  const getActivityColor = (type: TripActivity['type']) => {
    switch (type) {
      case 'transport': return 'bg-blue-500';
      case 'accommodation': return 'bg-green-500';
      case 'food': return 'bg-orange-500';
      case 'activity': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const addActivity = (dayIndex: number) => {
    if (!newActivity.title || !newActivity.time) return;

    const activity: TripActivity = {
      id: `act-${Date.now()}`,
      ...newActivity
    };

    setDays(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, activities: [...day.activities, activity].sort((a, b) => a.time.localeCompare(b.time)) }
        : day
    ));

    setNewActivity({ time: "", title: "", location: "", type: "activity" });
    console.log("Added activity:", activity);
  };

  const removeActivity = (dayIndex: number, activityId: string) => {
    setDays(prev => prev.map((day, index) => 
      index === dayIndex 
        ? { ...day, activities: day.activities.filter(act => act.id !== activityId) }
        : day
    ));
    console.log("Removed activity:", activityId);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Trip Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{tripTitle}</CardTitle>
              <div className="flex items-center gap-4 mt-2 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{destination}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{startDate} - {endDate}</span>
                </div>
              </div>
            </div>
            
            {/* Participants */}
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {participants.map((participant) => (
                  <Avatar key={participant.id} className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={participant.avatar} alt={participant.name} />
                    <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <Button variant="outline" size="sm" data-testid="button-invite-travelers">
                <Users className="h-4 w-4 mr-2" />
                Invite
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Daily Itinerary */}
      <div className="space-y-6">
        {days.map((day, dayIndex) => (
          <Card key={dayIndex}>
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                {day.date}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Existing Activities */}
                {day.activities.map((activity, actIndex) => {
                  const Icon = getActivityIcon(activity.type);
                  return (
                    <div 
                      key={activity.id}
                      className="flex items-start gap-3 p-3 rounded-lg border border-border hover-elevate group"
                    >
                      <div className="flex items-center gap-2">
                        <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-move" />
                        <div className={`p-2 rounded-full text-white ${getActivityColor(activity.type)}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{activity.time}</span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {activity.type}
                          </Badge>
                          {activity.cost && (
                            <Badge variant="secondary" className="text-xs">
                              {activity.cost}
                            </Badge>
                          )}
                        </div>
                        <h4 className="font-semibold mt-1">{activity.title}</h4>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{activity.location}</span>
                        </div>
                        {activity.notes && (
                          <p className="text-sm text-muted-foreground mt-1">{activity.notes}</p>
                        )}
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeActivity(dayIndex, activity.id)}
                        data-testid={`button-remove-activity-${activity.id}`}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  );
                })}

                {/* Add New Activity */}
                <div className="border-2 border-dashed border-border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
                    <Input
                      type="time"
                      value={newActivity.time}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, time: e.target.value }))}
                      placeholder="Time"
                      data-testid={`input-activity-time-${dayIndex}`}
                    />
                    <Input
                      value={newActivity.title}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Activity title"
                      data-testid={`input-activity-title-${dayIndex}`}
                    />
                    <Input
                      value={newActivity.location}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="Location"
                      data-testid={`input-activity-location-${dayIndex}`}
                    />
                    <select
                      value={newActivity.type}
                      onChange={(e) => setNewActivity(prev => ({ ...prev, type: e.target.value as any }))}
                      className="px-3 py-2 rounded-md border border-border bg-background"
                      data-testid={`select-activity-type-${dayIndex}`}
                    >
                      <option value="activity">Activity</option>
                      <option value="transport">Transport</option>
                      <option value="accommodation">Accommodation</option>
                      <option value="food">Food</option>
                    </select>
                  </div>
                  <Button 
                    onClick={() => addActivity(dayIndex)}
                    disabled={!newActivity.title || !newActivity.time}
                    data-testid={`button-add-activity-${dayIndex}`}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Activity
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add New Day Button */}
      <div className="text-center">
        <Button variant="outline" size="lg" data-testid="button-add-day">
          <Plus className="h-4 w-4 mr-2" />
          Add Another Day
        </Button>
      </div>
    </div>
  );
}