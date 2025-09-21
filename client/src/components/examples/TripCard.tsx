import TripCard from '../TripCard';
import beachImage from "@assets/generated_images/Tropical_beach_destination_ec483f81.png";

export default function TripCardExample() {
  // Mock trip data
  const mockTrip = {
    id: "trip-1",
    title: "Paradise Beach Adventure",
    destination: "Maldives, Indian Ocean",
    image: beachImage,
    startDate: "Mar 15, 2024",
    endDate: "Mar 22, 2024",
    organizer: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face",
      rating: 4.8
    },
    participants: 3,
    maxParticipants: 6,
    price: "$1,200/person",
    tags: ["Beach", "Snorkeling", "Photography", "Relaxation"],
    description: "Join us for an amazing week in paradise! We'll explore pristine beaches, enjoy world-class snorkeling, and capture stunning sunsets together.",
    isLiked: false
  };

  return (
    <div className="max-w-sm">
      <TripCard {...mockTrip} />
    </div>
  );
}