import MapPlaceholder from '../MapPlaceholder';

export default function MapPlaceholderExample() {
  // Mock map markers data
  const mockMarkers = [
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
    },
    {
      id: "marker-4",
      latitude: 40.7505,
      longitude: -73.9934,
      user: {
        id: "user-4",
        name: "David Kim",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
        age: 30
      },
      destination: "Empire State Building",
      tripType: "Architecture",
      dates: "Apr 1-3"
    }
  ];

  return <MapPlaceholder markers={mockMarkers} />;
}