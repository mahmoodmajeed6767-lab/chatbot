import { get, del, patch } from "./client";

export function getDashboard() {
  return get("/admin/dashboard");
}

export function listUsers() {
  return get("/admin/users");
}

export function deleteUser(id) {
  return del(`/admin/users/${id}`);
}

export function deactivateUser(id) {
  return patch(`/admin/users/${id}/deactivate`);
}
