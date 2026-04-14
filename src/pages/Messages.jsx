import { useState } from "react";
import {
  MessageSquareText,
  Search,
  Send,
  CircleDot,
  ChevronLeft,
} from "lucide-react";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";

const mockConversations = [
  {
    id: 1,
    name: "Jordan Davis",
    initials: "JD",
    color: "bg-purple-200 text-purple-700",
    listing: "Tigerland Apartments",
    lastMessage: "Are you still looking for a roommate for August?",
    time: "2m ago",
    unread: 2,
    messages: [
      { id: 1, from: "them", text: "Hey! I saw your listing on StudentNest.", time: "10:30 AM" },
      { id: 2, from: "me", text: "Hi Jordan! Yeah, we still have a spot open.", time: "10:32 AM" },
      { id: 3, from: "them", text: "That's great. What's the move-in date?", time: "10:33 AM" },
      { id: 4, from: "me", text: "August 1st. Rent is $750/mo split between roommates.", time: "10:35 AM" },
      { id: 5, from: "them", text: "Perfect, that works with my budget.", time: "10:36 AM" },
      { id: 6, from: "them", text: "Are you still looking for a roommate for August?", time: "10:38 AM" },
    ],
  },
  {
    id: 2,
    name: "Alex Rivera",
    initials: "AR",
    color: "bg-blue-200 text-blue-700",
    listing: "Campus Crossing",
    lastMessage: "I can move in as early as July if needed.",
    time: "1h ago",
    unread: 0,
    messages: [
      { id: 1, from: "them", text: "Hi! Is the Campus Crossing spot still available?", time: "9:00 AM" },
      { id: 2, from: "me", text: "Yes it is! Are you an LSU student?", time: "9:05 AM" },
      { id: 3, from: "them", text: "Yep, junior in engineering. Looking for a quiet place.", time: "9:07 AM" },
      { id: 4, from: "them", text: "I can move in as early as July if needed.", time: "9:10 AM" },
    ],
  },
  {
    id: 3,
    name: "Taylor Smith",
    initials: "TS",
    color: "bg-yellow-200 text-yellow-700",
    listing: "University Club Townhomes",
    lastMessage: "Let me know when you want to check it out!",
    time: "3h ago",
    unread: 1,
    messages: [
      { id: 1, from: "me", text: "Hey Taylor, I'm interested in the townhome listing.", time: "7:00 AM" },
      { id: 2, from: "them", text: "Awesome! It's a great place, close to campus.", time: "7:15 AM" },
      { id: 3, from: "me", text: "What are the utilities like?", time: "7:20 AM" },
      { id: 4, from: "them", text: "About $80/mo per person for electric and internet.", time: "7:25 AM" },
      { id: 5, from: "them", text: "Let me know when you want to check it out!", time: "7:30 AM" },
    ],
  },
  {
    id: 4,
    name: "Morgan Chen",
    initials: "MC",
    color: "bg-green-200 text-green-700",
    listing: "The Retreat at Baton Rouge",
    lastMessage: "Sounds good, talk soon!",
    time: "1d ago",
    unread: 0,
    messages: [
      { id: 1, from: "them", text: "Hi there! Saw you're looking for roommates at The Retreat.", time: "Yesterday" },
      { id: 2, from: "me", text: "Yes! We need one more person. Are you interested?", time: "Yesterday" },
      { id: 3, from: "them", text: "Definitely. I'm a sophomore, pretty chill and clean.", time: "Yesterday" },
      { id: 4, from: "me", text: "Great, I'll send you more details later today.", time: "Yesterday" },
      { id: 5, from: "them", text: "Sounds good, talk soon!", time: "Yesterday" },
    ],
  },
];

export default function Messages() {
  const { user } = useAuth();
  const [activeConversation, setActiveConversation] = useState(mockConversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [conversations, setConversations] = useState(mockConversations);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileShowChat, setMobileShowChat] = useState(false);

  const filteredConversations = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.listing.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  function handleSend(event) {
    event.preventDefault();
    if (!newMessage.trim()) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

    const updatedConversations = conversations.map((c) => {
      if (c.id !== activeConversation.id) return c;
      return {
        ...c,
        lastMessage: newMessage,
        time: "Just now",
        messages: [
          ...c.messages,
          { id: c.messages.length + 1, from: "me", text: newMessage, time: timeStr },
        ],
      };
    });

    setConversations(updatedConversations);
    setActiveConversation(
      updatedConversations.find((c) => c.id === activeConversation.id),
    );
    setNewMessage("");
  }

  function handleSelectConversation(conversation) {
    setActiveConversation(conversation);
    setMobileShowChat(true);
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
        {/* Conversation List */}
        <aside
          className={`${mobileShowChat ? "hidden md:flex" : "flex"} w-full md:w-96 flex-col border-r border-slate-200 bg-white`}
        >
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-2xl bg-purple-100 p-2.5 text-purple-700">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">Messages</h1>
                <p className="text-xs text-slate-500">
                  {conversations.length} conversation{conversations.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => handleSelectConversation(conversation)}
                className={`w-full flex items-start gap-3 p-4 text-left transition hover:bg-slate-50 ${
                  activeConversation?.id === conversation.id
                    ? "bg-purple-50 border-l-4 border-purple-600"
                    : "border-l-4 border-transparent"
                }`}
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${conversation.color}`}
                >
                  {conversation.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-slate-900">
                      {conversation.name}
                    </span>
                    <span className="shrink-0 text-xs text-slate-400">
                      {conversation.time}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-purple-600">
                    {conversation.listing}
                  </p>
                  <p className="mt-1 truncate text-sm text-slate-500">
                    {conversation.lastMessage}
                  </p>
                </div>
                {conversation.unread > 0 && (
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white">
                    {conversation.unread}
                  </span>
                )}
              </button>
            ))}

            {filteredConversations.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-400">
                No conversations found.
              </div>
            )}
          </div>
        </aside>

        {/* Chat Area */}
        <main
          className={`${mobileShowChat ? "flex" : "hidden md:flex"} flex-1 flex-col bg-slate-50`}
        >
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3 shadow-sm md:px-6">
                <button
                  type="button"
                  onClick={() => setMobileShowChat(false)}
                  className="md:hidden rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${activeConversation.color}`}
                >
                  {activeConversation.initials}
                </div>
                <div className="min-w-0">
                  <h2 className="font-bold text-slate-900">
                    {activeConversation.name}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CircleDot className="h-3 w-3 text-green-500" />
                    {activeConversation.listing}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
                <div className="mx-auto max-w-3xl space-y-4">
                  {activeConversation.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                          msg.from === "me"
                            ? "bg-purple-600 text-white rounded-br-md"
                            : "bg-white text-slate-900 border border-slate-200 rounded-bl-md"
                        }`}
                      >
                        <p>{msg.text}</p>
                        <p
                          className={`mt-1.5 text-[10px] ${
                            msg.from === "me" ? "text-purple-200" : "text-slate-400"
                          }`}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="border-t border-slate-200 bg-white px-4 py-3 md:px-6">
                <form
                  onSubmit={handleSend}
                  className="mx-auto flex max-w-3xl items-center gap-3"
                >
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-600 text-white transition hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
              <div className="rounded-2xl bg-purple-100 p-4 text-purple-700">
                <MessageSquareText className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Your messages
              </h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                Select a conversation from the sidebar to start chatting with
                potential roommates and landlords.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
