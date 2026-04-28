import mockConversations from "../../data/mockConversations";
import { request } from "./client";
import { USE_MOCK_API } from "./config";
import { readStoredValue, writeStoredValue } from "./storage";

const CONVERSATION_STORAGE_KEY = "conversations";

function getInitialConversations() {
  return mockConversations.map((conversation) => ({
    ...conversation,
    id: String(conversation.id),
    listingId: String(conversation.listingId),
    messages: conversation.messages.map((message) => ({
      ...message,
      id: String(message.id),
      attachments: message.attachments || [],
    })),
  }));
}

function loadConversationStore() {
  return readStoredValue(CONVERSATION_STORAGE_KEY, getInitialConversations());
}

function saveConversationStore(conversations) {
  writeStoredValue(CONVERSATION_STORAGE_KEY, conversations);
}

function normalizeConversation(conversation) {
  return {
    ...conversation,
    id: String(conversation.id),
    listingId: String(conversation.listingId),
    messages: (conversation.messages || []).map((message) => ({
      ...message,
      id: String(message.id),
      attachments: message.attachments || [],
    })),
  };
}

export async function getConversations() {
  if (USE_MOCK_API) {
    const conversationStore = loadConversationStore();
    return conversationStore.map((conversation) => normalizeConversation(conversation));
  }

  const payload = await request("/conversations");
  const items = payload?.items || payload || [];
  return items.map((conversation) => normalizeConversation(conversation));
}

function normalizeMessageInput(messageInput) {
  if (typeof messageInput === "string") {
    return {
      body: messageInput,
      attachments: [],
    };
  }

  return {
    body: messageInput.body || "",
    attachments: messageInput.attachments || [],
  };
}

export async function sendConversationMessage(conversationId, messageInput) {
  const nextMessageInput = normalizeMessageInput(messageInput);

  if (USE_MOCK_API) {
    const conversationStore = loadConversationStore();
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
      text: nextMessageInput.body,
      time,
      attachments: nextMessageInput.attachments,
    };

    target.messages = [...target.messages, nextMessage];
    target.lastMessage =
      nextMessageInput.body ||
      (nextMessageInput.attachments.length === 1
        ? `Sent ${nextMessageInput.attachments[0].name}`
        : `Sent ${nextMessageInput.attachments.length} files`);
    target.time = "Just now";
    saveConversationStore(conversationStore);

    return normalizeConversation(target);
  }

  const payload = await request(`/conversations/${conversationId}/messages`, {
    method: "POST",
    body: nextMessageInput,
  });

  return normalizeConversation(payload);
}
