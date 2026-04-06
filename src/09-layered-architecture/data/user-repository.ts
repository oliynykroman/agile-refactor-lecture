// Concept: Layered Architecture — data/user-repository.ts
// Status: ARCHITECTURAL — data access layer
//
// The data layer implements the repository interface defined in the domain.
// It knows how to store and retrieve data (in-memory here; could be a database).
// It depends on domain types but NOT on the presentation layer.
//
// This layer can be swapped (e.g., in-memory → PostgreSQL) without
// changing any business logic or presentation code.

import { User } from "../domain/user";
import { UserRepository } from "../domain/user-service";

export class InMemoryUserRepository implements UserRepository {
  private users: Map<string, User> = new Map();

  findById(id: string): User | undefined {
    return this.users.get(id);
  }

  findAll(): User[] {
    return Array.from(this.users.values());
  }

  save(user: User): void {
    this.users.set(user.id, user);
  }
}
