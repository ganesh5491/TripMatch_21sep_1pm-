import TripPlanner from '../TripPlanner';

export default function TripPlannerExample() {
  // Mock trip data
  const mockParticipants = [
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

  return (
    <TripPlanner
      tripTitle="Paradise Beach Adventure"
      destination="Maldives, Indian Ocean"
      startDate="March 15, 2024"
      endDate="March 22, 2024"
      participants={mockParticipants}
    />
  );
}