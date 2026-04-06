// Concept: Layered Architecture — domain/user.ts
// Status: ARCHITECTURAL — domain model (business entity)
//
// The domain layer contains business entities and rules.
// It has no dependency on data access or presentation.
// This is the innermost layer — all other layers depend on it.

export interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

export function isAdmin(user: User): boolean {
  return user.role === "admin";
}

export function canEdit(user: User): boolean {
  return user.role === "admin" || user.role === "editor";
}
