import { useEffect, useMemo, useState } from "react";
import {
  MessageSquareText,
  Search,
  Send,
  CircleDot,
  ChevronLeft,
} from "lucide-react";
import {
  addDoc,
  collection,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import Navbar from "../components/Navbar";
import { useAuth } from "../hooks/useAuth";
import { db } from "../lib/firebase";

const avatarColors = [
  "bg-purple-200 text-purple-700",
  "bg-blue-200 text-blue-700",
  "bg-yellow-200 text-yellow-700",
  "bg-green-200 text-green-700",
  "bg-pink-200 text-pink-700",
  "bg-indigo-200 text-indigo-700",
];

function getInitials(name) {
  if (!name) return "?";
  return name.slice(0, 2).toUpperCase();
}

function getColorByIndex(index) {
  return avatarColors[index % avatarColors.length];
}

function buildConversationId(uidA, uidB) {
  return [uidA, uidB].sort().join("_");
}

function formatTime(value) {
  if (!value) return "";
  const date = typeof value?.toDate === "function" ? value.toDate() : new Date(value);
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export default function Messages() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadUsers() {
      if (!user?.uid) return;

      try {
        setLoading(true);
        const snapshot = await getDocs(collection(db, "users"));

        const loadedUsers = snapshot.docs
          .map((docSnap, index) => ({
            id: docSnap.id,
            color: getColorByIndex(index),
            ...docSnap.data(),
          }))
          .filter((person) => person.uid !== user.uid);

        setUsers(loadedUsers);

        if (loadedUsers.length > 0) {
          setActiveUser(loadedUsers[0]);
        }
      } catch (err) {
        setError("Could not load users.");
      } finally {
        setLoading(false);
      }
    }

    loadUsers();
  }, [user]);

  useEffect(() => {
    if (!user?.uid || !activeUser?.uid) {
      setMessages([]);
      return;
    }

    const conversationId = buildConversationId(user.uid, activeUser.uid);

    const messagesRef = collection(
      db,
      "conversations",
      conversationId,
      "messages"
    );

    const q = query(messagesRef, orderBy("createdAt", "asc"));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loadedMessages = snapshot.docs.map((docSnap) => ({
          id: docSnap.id,
          ...docSnap.data(),
        }));

        setMessages(loadedMessages);
      },
      () => {
        setError("Could not load messages.");
      }
    );

    return unsubscribe;
  }, [user, activeUser]);

  const filteredUsers = useMemo(() => {
    return users.filter((person) =>
      person.username?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  async function handleSend(event) {
    event.preventDefault();

    if (!user?.uid || !activeUser?.uid || !newMessage.trim() || sending) return;

    try {
      setSending(true);

      const conversationId = buildConversationId(user.uid, activeUser.uid);

      await addDoc(
        collection(db, "conversations", conversationId, "messages"),
        {
          senderUid: user.uid,
          receiverUid: activeUser.uid,
          text: newMessage.trim(),
          createdAt: serverTimestamp(),
        }
      );

      setNewMessage("");
    } catch (err) {
      setError("Could not send your message.");
    } finally {
      setSending(false);
    }
  }

  function handleSelectUser(person) {
    setActiveUser(person);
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
                <p className="text-xs text-slate-500">
                  {users.length} user{users.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-100"
              />
            </div>

            {error ? (
              <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            ) : null}
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-8 text-center text-sm text-slate-400">
                Loading users...
              </div>
            ) : filteredUsers.length > 0 ? (
              filteredUsers.map((person) => (
                <button
                  key={person.uid}
                  type="button"
                  onClick={() => handleSelectUser(person)}
                  className={`w-full flex items-start gap-3 p-4 text-left transition hover:bg-slate-50 ${
                    activeUser?.uid === person.uid
                      ? "bg-purple-50 border-l-4 border-purple-600"
                      : "border-l-4 border-transparent"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${person.color}`}
                  >
                    {getInitials(person.username)}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-semibold text-slate-900">
                        {person.username}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-purple-600">
                      StudentNest Chat
                    </p>
                    <p className="mt-1 truncate text-sm text-slate-500">
                      {person.email}
                    </p>
                  </div>
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-sm text-slate-400">
                No users found.
              </div>
            )}
          </div>
        </aside>

        <main
          className={`${mobileShowChat ? "flex" : "hidden md:flex"} flex-1 flex-col bg-slate-50`}
        >
          {activeUser ? (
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
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold ${activeUser.color}`}
                >
                  {getInitials(activeUser.username)}
                </div>

                <div className="min-w-0">
                  <h2 className="font-bold text-slate-900">
                    {activeUser.username}
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <CircleDot className="h-3 w-3 text-green-500" />
                    StudentNest Chat
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
                <div className="mx-auto max-w-3xl space-y-4">
                  {messages.length > 0 ? (
                    messages.map((msg) => {
                      const isMe = msg.senderUid === user.uid;

                      return (
                        <div
                          key={msg.id}
                          className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                              isMe
                                ? "bg-purple-600 text-white rounded-br-md"
                                : "bg-white text-slate-900 border border-slate-200 rounded-bl-md"
                            }`}
                          >
                            <p>{msg.text}</p>
                            <p
                              className={`mt-1.5 text-[10px] ${
                                isMe ? "text-purple-200" : "text-slate-400"
                              }`}
                            >
                              {formatTime(msg.createdAt)}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="flex justify-center">
                      <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                        No messages yet. Start the conversation.
                      </div>
                    </div>
                  )}
                </div>
              </div>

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
                    disabled={!newMessage.trim() || sending}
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
                Select a user from the sidebar to start chatting.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}