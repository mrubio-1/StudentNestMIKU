import mockConversations from "../../data/mockConversations";
import { request } from "./client";
import { USE_MOCK_API } from "./config";

const conversationStore = mockConversations.map((conversation) => ({
  ...conversation,
  id: String(conversation.id),
  listingId: String(conversation.listingId),
  messages: conversation.messages.map((message) => ({
    ...message,
    id: String(message.id),
  })),
}));

function normalizeConversation(conversation) {
  return {
    ...conversation,
    id: String(conversation.id),
    listingId: String(conversation.listingId),
  };
}

export async function getConversations() {
  if (USE_MOCK_API) {
    return conversationStore.map((conversation) => normalizeConversation(conversation));
  }

  const payload = await request("/conversations");
  const items = payload?.items || payload || [];
  return items.map((conversation) => normalizeConversation(conversation));
}

export async function sendConversationMessage(conversationId, messageBody) {
  if (USE_MOCK_API) {
    const target = conversationStore.find(
      (conversation) => conversation.id === String(conversationId),
    );

    if (!target) {
      throw new Error("Conversation not found.");
    }

    const time = new Date().toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    });

    const nextMessage = {
      id: String(target.messages.length + 1),
      from: "me",
      text: messageBody,
      time,
    };

    target.messages = [...target.messages, nextMessage];
    target.lastMessage = messageBody;
    target.time = "Just now";

    return normalizeConversation(target);
  }

  const payload = await request(`/conversations/${conversationId}/messages`, {
    method: "POST",
    body: { body: messageBody },
  });

  return normalizeConversation(payload);
}
