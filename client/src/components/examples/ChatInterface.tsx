import ChatInterface from '../ChatInterface';

export default function ChatInterfaceExample() {
  // Mock chat data
  const mockParticipants = [
    {
      id: "current-user",
      name: "You",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isOnline: true
    },
    {
      id: "user-1",
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b6b0e31e?w=150&h=150&fit=crop&crop=face",
      isOnline: true
    }
  ];

  const mockMessages = [
    {
      id: "msg-1",
      senderId: "user-1",
      content: "Hey! So excited about our trip to Maldives! 🏝️",
      timestamp: "2:30 PM",
      type: "text" as const
    },
    {
      id: "msg-2",
      senderId: "current-user",
      content: "Me too! I can't wait to try snorkeling there. Have you been before?",
      timestamp: "2:32 PM",
      type: "text" as const
    },
    {
      id: "msg-3",
      senderId: "user-1",
      content: "No, it's my first time! I've been practicing in the pool though 😄",
      timestamp: "2:33 PM",
      type: "text" as const
    },
    {
      id: "msg-4",
      senderId: "current-user",
      content: "That's smart! I found some great spots we should check out.",
      timestamp: "2:35 PM",
      type: "text" as const
    },
    {
      id: "msg-5",
      senderId: "user-1",
      content: "Perfect! Can you share the location?",
      timestamp: "2:36 PM",
      type: "text" as const
    }
  ];

  return (
    <div className="max-w-md mx-auto">
      <ChatInterface 
        participants={mockParticipants}
        messages={mockMessages}
        currentUserId="current-user"
      />
    </div>
  );
}