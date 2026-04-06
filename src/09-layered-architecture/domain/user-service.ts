// Concept: Layered Architecture — domain/user-service.ts
// Status: ARCHITECTURAL — business logic layer
//
// The domain service contains business rules and use cases.
// It depends only on domain types and the repository interface.
// It does NOT depend on the presentation layer or HTTP details.
//
// Dependency direction: domain ← data (through interface injection)

import { User } from "./user";

export interface UserRepository {
  findById(id: string): User | undefined;
  findAll(): User[];
  save(user: User): void;
}

export class UserService {
  constructor(private readonly repository: UserRepository) {}

  getUserById(id: string): User {
    const user = this.repository.findById(id);
    if (!user) {
      throw new Error(`User not found: ${id}`);
    }
    return user;
  }

  listAllUsers(): User[] {
    return this.repository.findAll();
  }

  createUser(user: User): void {
    const existing = this.repository.findById(user.id);
    if (existing) {
      throw new Error(`User already exists: ${user.id}`);
    }
    this.repository.save(user);
  }
}
