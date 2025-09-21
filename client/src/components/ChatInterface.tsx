import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Send, 
  Phone, 
  Video, 
  MoreHorizontal,
  MapPin,
  Image,
  Paperclip
} from "lucide-react";

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'location' | 'image';
}

interface ChatParticipant {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
}

interface ChatInterfaceProps {
  participants: ChatParticipant[];
  messages: Message[];
  currentUserId: string;
}

export default function ChatInterface({ 
  participants, 
  messages, 
  currentUserId 
}: ChatInterfaceProps) {
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    
    console.log("Sending message:", newMessage);
    setNewMessage("");
    
    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const otherParticipants = participants.filter(p => p.id !== currentUserId);

  return (
    <Card className="h-[600px] flex flex-col">
      {/* Chat Header */}
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center gap-3">
          {otherParticipants.length === 1 ? (
            <>
              <div className="relative">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={otherParticipants[0].avatar} alt={otherParticipants[0].name} />
                  <AvatarFallback>{otherParticipants[0].name.charAt(0)}</AvatarFallback>
                </Avatar>
                {otherParticipants[0].isOnline && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                )}
              </div>
              <div>
                <h3 className="font-semibold">{otherParticipants[0].name}</h3>
                <p className="text-sm text-muted-foreground">
                  {otherParticipants[0].isOnline ? "Online" : "Last seen recently"}
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="flex -space-x-2">
                {otherParticipants.slice(0, 3).map((participant) => (
                  <Avatar key={participant.id} className="h-8 w-8 border-2 border-background">
                    <AvatarImage src={participant.avatar} alt={participant.name} />
                    <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <div>
                <h3 className="font-semibold">Group Chat</h3>
                <p className="text-sm text-muted-foreground">
                  {participants.length} participants
                </p>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" data-testid="button-voice-call">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-video-call">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-chat-options">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      {/* Messages Area */}
      <CardContent className="flex-1 overflow-y-auto space-y-4 pb-0">
        {messages.map((message) => {
          const isCurrentUser = message.senderId === currentUserId;
          const sender = participants.find(p => p.id === message.senderId);
          
          return (
            <div key={message.id} className={`flex gap-3 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
              {!isCurrentUser && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={sender?.avatar} alt={sender?.name} />
                  <AvatarFallback>{sender?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
              )}
              
              <div className={`max-w-[70%] ${isCurrentUser ? 'order-first' : ''}`}>
                <div className={`p-3 rounded-lg ${
                  isCurrentUser 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted'
                }`}>
                  {message.type === 'location' ? (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">Shared location</span>
                    </div>
                  ) : message.type === 'image' ? (
                    <div className="space-y-2">
                      <div className="bg-gray-200 rounded h-32 flex items-center justify-center">
                        <Image className="h-8 w-8 text-gray-400" />
                      </div>
                      <p className="text-sm">{message.content}</p>
                    </div>
                  ) : (
                    <p className="text-sm">{message.content}</p>
                  )}
                </div>
                <p className={`text-xs text-muted-foreground mt-1 ${
                  isCurrentUser ? 'text-right' : 'text-left'
                }`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          );
        })}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={otherParticipants[0]?.avatar} alt="Typing..." />
              <AvatarFallback>...</AvatarFallback>
            </Avatar>
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </CardContent>

      {/* Message Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" data-testid="button-attach-file">
            <Paperclip className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" data-testid="button-share-location">
            <MapPin className="h-4 w-4" />
          </Button>
          <div className="flex-1">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="bg-background"
              data-testid="input-chat-message"
            />
          </div>
          <Button 
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            data-testid="button-send-message"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}