import Navigation from '../Navigation';

export default function NavigationExample() {
  // Mock user data
  const mockUser = {
    name: "Alex Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  return <Navigation user={mockUser} />;
}