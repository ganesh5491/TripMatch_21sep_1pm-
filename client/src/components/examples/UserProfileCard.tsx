import UserProfileCard from '../UserProfileCard';

export default function UserProfileCardExample() {
  // Mock user data
  const mockUser = {
    id: "user-1",
    name: "Emma Rodriguez",
    age: 26,
    location: "Barcelona, Spain",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    bio: "Adventure seeker and photography enthusiast 📸 Love exploring hidden gems and meeting fellow travelers. Always up for hiking, beach days, and trying local cuisine!",
    interests: ["Photography", "Hiking", "Beach", "Food", "Culture", "Art"],
    rating: 4.9,
    reviewCount: 24,
    tripsCompleted: 12,
    isVerified: true,
    isOnline: true,
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=400&fit=crop&crop=face",
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=400&fit=crop"
    ],
    compatibility: 87
  };

  return <UserProfileCard {...mockUser} />;
}