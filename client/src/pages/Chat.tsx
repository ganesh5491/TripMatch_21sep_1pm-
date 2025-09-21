import { useState } from "react";
import ChatInterface from "@/components/ChatInterface";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  MessageCircle,
  Search,
  Users,
  Video,
  Phone,
  MoreHorizontal,
  Star,
  MapPin
} from "lucide-react";

interface ChatConversation {
  id: string;
  participants: Array<{
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
  }>;
  lastMessage: {
    content: string;
    timestamp: string;
    senderId: string;
  };
  unreadCount: number;
  type: 'direct' | 'group';
  tripTitle?: string;
}

export default function Chat() {
  const [selectedChat, setSelectedChat] = useState<string | null>("chat-1");
  const [searchQuery, setSearchQuery] = useState("");

  // Mock chat conversations
  const conversations: ChatConversation[] = [
    {
      id: "chat-1",
      type: "direct",
      participants: [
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
      ],
      lastMessage: {
        content: "Perfect! Can you share the location?",
        timestamp: "2:36 PM",
        senderId: "user-1"
      },
      unreadCount: 2,
      tripTitle: "Paradise Beach Adventure"
    },
    {
      id: "chat-2", 
      type: "group",
      participants: [
        {
          id: "current-user",
          name: "You",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          isOnline: true
        },
        {
          id: "user-2",
          name: "Marco Rodriguez",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          isOnline: false
        },
        {
          id: "user-3",
          name: "Emma Wilson",
          avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
          isOnline: true
        }
      ],
      lastMessage: {
        content: "Anyone up for the sunrise hike tomorrow?",
        timestamp: "1:45 PM",
        senderId: "user-2"
      },
      unreadCount: 0,
      tripTitle: "Swiss Alps Hiking"
    },
    {
      id: "chat-3",
      type: "direct", 
      participants: [
        {
          id: "current-user",
          name: "You",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
          isOnline: true
        },
        {
          id: "user-4",
          name: "David Kim",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
          isOnline: false
        }
      ],
      lastMessage: {
        content: "Thanks for the restaurant recommendation!",
        timestamp: "Yesterday",
        senderId: "current-user"
      },
      unreadCount: 0,
      tripTitle: "Tokyo Food Tour"
    }
  ];

  // Mock messages for selected chat
  const chatMessages = [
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

  const selectedConversation = conversations.find(c => c.id === selectedChat);
  const otherParticipants = selectedConversation?.participants.filter(p => p.id !== "current-user") || [];

  const filteredConversations = conversations.filter(conv => 
    conv.participants.some(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    ) || 
    (conv.tripTitle && conv.tripTitle.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Messages</h1>
          <p className="text-xl text-muted-foreground">
            Connect with your travel companions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[700px]">
          {/* Chat List Sidebar */}
          <div className="lg:col-span-1">
            <Card className="h-full flex flex-col">
              <CardHeader>
                <div className="space-y-4">
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5" />
                    Conversations
                  </CardTitle>
                  
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search chats..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                      data-testid="input-search-chats"
                    />
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 overflow-y-auto p-0">
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => {
                    const isSelected = selectedChat === conversation.id;
                    const otherParticipants = conversation.participants.filter(p => p.id !== "current-user");
                    const displayName = conversation.type === 'group' 
                      ? conversation.tripTitle || 'Group Chat'
                      : otherParticipants[0]?.name;
                    
                    return (
                      <div
                        key={conversation.id}
                        className={`p-4 cursor-pointer border-b border-border hover-elevate ${
                          isSelected ? 'bg-primary/10 border-primary/20' : ''
                        }`}
                        onClick={() => setSelectedChat(conversation.id)}
                        data-testid={`chat-item-${conversation.id}`}
                      >
                        <div className="flex items-center gap-3">
                          {/* Avatar(s) */}
                          {conversation.type === 'direct' ? (
                            <div className="relative">
                              <Avatar className="h-12 w-12">
                                <AvatarImage src={otherParticipants[0]?.avatar} alt={otherParticipants[0]?.name} />
                                <AvatarFallback>{otherParticipants[0]?.name?.charAt(0)}</AvatarFallback>
                              </Avatar>
                              {otherParticipants[0]?.isOnline && (
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                              )}
                            </div>
                          ) : (
                            <div className="flex -space-x-2">
                              {otherParticipants.slice(0, 2).map((participant) => (
                                <Avatar key={participant.id} className="h-8 w-8 border-2 border-background">
                                  <AvatarImage src={participant.avatar} alt={participant.name} />
                                  <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold truncate">{displayName}</h4>
                              <div className="flex items-center gap-1">
                                {conversation.unreadCount > 0 && (
                                  <Badge className="bg-primary text-primary-foreground text-xs min-w-5 h-5">
                                    {conversation.unreadCount}
                                  </Badge>
                                )}
                                <span className="text-xs text-muted-foreground">
                                  {conversation.lastMessage.timestamp}
                                </span>
                              </div>
                            </div>
                            
                            {conversation.tripTitle && conversation.type === 'direct' && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                                <MapPin className="h-3 w-3" />
                                <span>{conversation.tripTitle}</span>
                              </div>
                            )}
                            
                            <p className="text-sm text-muted-foreground truncate">
                              {conversation.lastMessage.content}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-3">
            {selectedConversation ? (
              <ChatInterface
                participants={selectedConversation.participants}
                messages={chatMessages}
                currentUserId="current-user"
              />
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center">
                  <MessageCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Select a Conversation</h3>
                  <p className="text-muted-foreground">
                    Choose a chat from the sidebar to start messaging
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Online Status */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Recent Travel Companions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                {conversations
                  .flatMap(c => c.participants)
                  .filter((p, index, arr) => p.id !== "current-user" && arr.findIndex(participant => participant.id === p.id) === index)
                  .slice(0, 8)
                  .map((participant) => (
                    <div key={participant.id} className="flex flex-col items-center gap-2">
                      <div className="relative">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={participant.avatar} alt={participant.name} />
                          <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-background rounded-full ${
                          participant.isOnline ? 'bg-green-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                      <span className="text-xs text-center font-medium">{participant.name.split(' ')[0]}</span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}