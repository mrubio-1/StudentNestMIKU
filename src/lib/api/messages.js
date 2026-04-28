import mockConversations from "../../data/mockConversations";
import { getListingById } from "./listings";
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

function createClientMessageId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function normalizeConversation(conversation) {
  const seenMessageKeys = new Set();
  const messages = (conversation.messages || [])
    .map((message) => ({
      ...message,
      id: String(message.id),
      clientMessageId: message.clientMessageId || "",
      attachments: message.attachments || [],
    }))
    .filter((message) => {
      const messageKey = message.clientMessageId || message.id;

      if (seenMessageKeys.has(messageKey)) {
        return false;
      }

      seenMessageKeys.add(messageKey);
      return true;
    });

  return {
    ...conversation,
    id: String(conversation.id),
    listingId: String(conversation.listingId),
    messages,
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

export async function createConversationForListing(listingId) {
  if (USE_MOCK_API) {
    const conversationStore = loadConversationStore();
    const existingConversation = conversationStore.find(
      (conversation) => conversation.listingId === String(listingId),
    );

    if (existingConversation) {
      return normalizeConversation(existingConversation);
    }

    const listing = await getListingById(listingId);
    const nextConversation = {
      id: String(
        Math.max(...conversationStore.map((conversation) => Number(conversation.id)), 0) +
          1,
      ),
      listingId: String(listingId),
      name: listing?.owner?.displayName || "Listing contact",
      initials: "LC",
      color: "bg-purple-200 text-purple-700",
      listing: listing?.name || "Housing listing",
      lastMessage: "Start the conversation.",
      time: "Just now",
      unread: 0,
      messages: [],
    };

    conversationStore.unshift(nextConversation);
    saveConversationStore(conversationStore);
    return normalizeConversation(nextConversation);
  }

  const payload = await request("/conversations", {
    method: "POST",
    body: { listingId: String(listingId) },
  });

  return normalizeConversation(payload);
}

function normalizeMessageInput(messageInput) {
  if (typeof messageInput === "string") {
    return {
      body: messageInput,
      attachments: [],
      clientMessageId: createClientMessageId(),
    };
  }

  return {
    body: messageInput.body || "",
    attachments: messageInput.attachments || [],
    clientMessageId: messageInput.clientMessageId || createClientMessageId(),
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
      clientMessageId: nextMessageInput.clientMessageId,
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
