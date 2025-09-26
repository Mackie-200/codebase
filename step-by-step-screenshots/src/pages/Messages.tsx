import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Send, Search, Plus, MoreVertical, Paperclip } from "lucide-react";

interface MessagesProps {
  userType: "student" | "teacher" | "parent";
  userName: string;
  userRole: string;
}

interface Message {
  id: string;
  sender: string;
  senderRole: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  avatar: string;
}

interface Conversation {
  id: string;
  participant: string;
  participantRole: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  avatar: string;
}

const Messages = ({ userType, userName, userRole }: MessagesProps) => {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Sample conversations data
  const [conversations] = useState<Conversation[]>([
    {
      id: "1",
      participant: "Mr. Pfumo",
      participantRole: "Teacher",
      lastMessage: "Great job on your science test!",
      timestamp: "2 hours ago",
      unreadCount: 2,
      avatar: "MP"
    },
    {
      id: "2",
      participant: "Mrs. Chikwanha",
      participantRole: "Parent",
      lastMessage: "Thank you for the update on Martin's progress",
      timestamp: "1 day ago",
      unreadCount: 0,
      avatar: "MC"
    },
    {
      id: "3",
      participant: "Martin Ngoni",
      participantRole: "Student",
      lastMessage: "Can you help me with the math homework?",
      timestamp: "3 days ago",
      unreadCount: 1,
      avatar: "MN"
    }
  ]);

  // Sample messages for selected conversation
  const [messages] = useState<Message[]>([
    {
      id: "1",
      sender: "Mr. Pfumo",
      senderRole: "Teacher",
      content: "Hello! I wanted to discuss your recent test performance.",
      timestamp: "10:30 AM",
      isRead: true,
      avatar: "MP"
    },
    {
      id: "2",
      sender: userName,
      senderRole: userRole,
      content: "Hi Mr. Pfumo! I'd love to hear your feedback.",
      timestamp: "10:35 AM",
      isRead: true,
      avatar: userName.split(' ').map(n => n[0]).join('')
    },
    {
      id: "3",
      sender: "Mr. Pfumo",
      senderRole: "Teacher",
      content: "Great job on your science test! You've improved significantly. Keep up the good work!",
      timestamp: "10:40 AM",
      isRead: false,
      avatar: "MP"
    }
  ]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Here you would typically send the message to backend
      console.log("Sending message:", newMessage);
      setNewMessage("");
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participant.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedConv = conversations.find(conv => conv.id === selectedConversation);

  return (
    <div className="flex h-screen bg-gray-100">
      <DashboardSidebar userType={userType} />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader 
          title="Messages"
          userName={userName}
          userRole={userRole}
        />
        
        <main className="flex-1 flex">
          {/* Conversations List */}
          <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <Button size="sm" className="bg-[#1DB954] hover:bg-[#169944]">
                  <Plus className="w-4 h-4 mr-2" />
                  New Message
                </Button>
              </div>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                    selectedConversation === conversation.id ? 'bg-blue-50 border-l-4 border-l-[#1DB954]' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-gray-600 text-white">
                        {conversation.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-gray-900 truncate">
                          {conversation.participant}
                        </h4>
                        <span className="text-xs text-gray-500">
                          {conversation.timestamp}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-1">
                        {conversation.participantRole}
                      </p>
                      <p className="text-sm text-gray-500 truncate">
                        {conversation.lastMessage}
                      </p>
                      {conversation.unreadCount > 0 && (
                        <Badge className="mt-2 bg-[#1DB954] text-white">
                          {conversation.unreadCount} new
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Message Area */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Message Header */}
                <div className="p-4 bg-white border-b border-gray-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-gray-600 text-white">
                        {selectedConv?.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-medium">{selectedConv?.participant}</h3>
                      <p className="text-sm text-gray-500">{selectedConv?.participantRole}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.sender === userName ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      {message.sender !== userName && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gray-600 text-white text-xs">
                            {message.avatar}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender === userName
                            ? 'bg-[#1DB954] text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === userName ? 'text-green-100' : 'text-gray-500'
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                      {message.sender === userName && (
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-gray-600 text-white text-xs">
                            {message.avatar}
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 bg-white border-t border-gray-200">
                  <div className="flex items-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="w-4 h-4" />
                    </Button>
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-1 min-h-[40px] max-h-32 resize-none"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                    />
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-[#1DB954] hover:bg-[#169944]"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Select a conversation
                  </h3>
                  <p className="text-gray-500">
                    Choose a conversation from the list to start messaging
                  </p>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Messages;
