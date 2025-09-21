import MatchInterface from '../MatchInterface';

export default function MatchInterfaceExample() {
  // Mock users data for matching
  const mockUsers = [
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

  const handleMatch = (userId: string) => {
    console.log("Matched with user:", userId);
  };

  const handlePass = (userId: string) => {
    console.log("Passed on user:", userId);
  };

  return (
    <MatchInterface 
      users={mockUsers}
      onMatch={handleMatch}
      onPass={handlePass}
    />
  );
}