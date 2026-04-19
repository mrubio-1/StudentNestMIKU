import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ChevronLeft,
  CircleDot,
  MessageSquareText,
  Search,
  Send,
} from "lucide-react";
import Navbar from "../components/Navbar";
import {
  getConversations,
  sendConversationMessage,
} from "../lib/api/messages";

export default function Messages() {
  const [searchParams] = useSearchParams();
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadConversations() {
      setLoading(true);
      setError("");

      try {
        const nextConversations = await getConversations();

        if (!active) {
          return;
        }

        setConversations(nextConversations);
      } catch (loadError) {
        if (active) {
          setError(loadError.message || "Unable to load conversations.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadConversations();

    return () => {
      active = false;
    };
  }, []);

  const filteredConversations = useMemo(
    () =>
      conversations.filter(
        (conversation) =>
          conversation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          conversation.listing.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [conversations, searchQuery],
  );

  useEffect(() => {
    if (!filteredConversations.length) {
      setActiveConversationId(null);
      return;
    }

    const requestedListingId = searchParams.get("listing");

    if (requestedListingId) {
      const requestedConversation = filteredConversations.find(
        (conversation) => conversation.listingId === requestedListingId,
      );

      if (requestedConversation) {
        setActiveConversationId(requestedConversation.id);
        return;
      }
    }

    if (
      activeConversationId &&
      filteredConversations.some(
        (conversation) => conversation.id === activeConversationId,
      )
    ) {
      return;
    }

    setActiveConversationId(filteredConversations[0].id);
  }, [activeConversationId, filteredConversations, searchParams]);

  const activeConversation =
    filteredConversations.find(
      (conversation) => conversation.id === activeConversationId,
    ) || null;

  async function handleSend(event) {
    event.preventDefault();

    if (!activeConversation || !newMessage.trim()) {
      return;
    }

    setSending(true);

    try {
      const updatedConversation = await sendConversationMessage(
        activeConversation.id,
        newMessage.trim(),
      );

      setConversations((currentConversations) =>
        currentConversations.map((conversation) =>
          conversation.id === updatedConversation.id
            ? updatedConversation
            : conversation,
        ),
      );
      setNewMessage("");
    } catch (sendError) {
      setError(sendError.message || "Unable to send the message right now.");
    } finally {
      setSending(false);
    }
  }

  function handleSelectConversation(conversationId) {
    setActiveConversationId(conversationId);
    setMobileShowChat(true);
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <Navbar />

      <div className="flex-1 flex overflow-hidden">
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
                <p className="text-xs text-slate-500">Talk with other students</p>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-slate-400">
                Loading conversations...
              </div>
            ) : error && conversations.length === 0 ? (
              <div className="p-8 text-center text-sm text-red-500">
                {error}
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-400">
                No conversations found.
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <button
                  key={conversation.id}
                  type="button"
                  onClick={() => handleSelectConversation(conversation.id)}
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
                  {conversation.unread > 0 ? (
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-600 text-[10px] font-bold text-white">
                      {conversation.unread}
                    </span>
                  ) : null}
                </button>
              ))
            )}
          </div>
        </aside>

        <main
          className={`${mobileShowChat ? "flex" : "hidden md:flex"} flex-1 flex-col bg-slate-50`}
        >
          {activeConversation ? (
            <>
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

              <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
                <div className="mx-auto max-w-3xl space-y-4">
                  {activeConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                          message.from === "me"
                            ? "bg-purple-600 text-white rounded-br-md"
                            : "bg-white text-slate-900 border border-slate-200 rounded-bl-md"
                        }`}
                      >
                        <p>{message.text}</p>
                        <p
                          className={`mt-1.5 text-[10px] ${
                            message.from === "me"
                              ? "text-purple-200"
                              : "text-slate-400"
                          }`}
                        >
                          {message.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 bg-white px-4 py-3 md:px-6">
                {error ? (
                  <p className="mx-auto mb-3 max-w-3xl text-sm text-red-500">
                    {error}
                  </p>
                ) : null}
                <form
                  onSubmit={handleSend}
                  className="mx-auto flex max-w-3xl items-center gap-3"
                >
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(event) => setNewMessage(event.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
                  />
                  <button
                    type="submit"
                    disabled={sending || !newMessage.trim()}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-purple-600 text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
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
                Select a conversation to read messages about a listing.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
