import { get, post, del } from "./client";

export function listChats() {
  return get("/chats/");
}

export function createChat(title) {
  return post("/chats/", { title });
}

export function getChat(id) {
  return get(`/chats/${id}`);
}

export function sendMessage(chatId, content) {
  return post(`/chats/${chatId}/messages`, { content });
}

export function deleteChat(id) {
  return del(`/chats/${id}`);
}
