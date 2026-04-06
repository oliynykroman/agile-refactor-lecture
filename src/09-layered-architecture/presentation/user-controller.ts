// Concept: Layered Architecture — presentation/user-controller.ts
// Status: ARCHITECTURAL — presentation layer (simulated HTTP-like controller)
//
// The presentation layer handles incoming requests and formats responses.
// It depends on the domain service but NOT on the data layer directly.
// No web framework is used — HTTP is simulated with plain objects.
//
// Dependency direction (one-way):
//   presentation → domain (UserService)
//                  domain → data (via UserRepository interface)

import { UserService } from "../domain/user-service";

interface Request {
  params: Record<string, string>;
  body?: Record<string, unknown>;
}

interface Response {
  status: number;
  body: unknown;
}

export class UserController {
  constructor(private readonly userService: UserService) {}

  getUser(request: Request): Response {
    try {
      const user = this.userService.getUserById(request.params.id);
      return { status: 200, body: user };
    } catch {
      return { status: 404, body: { error: "User not found" } };
    }
  }

  listUsers(_request: Request): Response {
    const users = this.userService.listAllUsers();
    return { status: 200, body: users };
  }

  createUser(request: Request): Response {
    try {
      const { id, name, email, role } = request.body as {
        id: string;
        name: string;
        email: string;
        role: "admin" | "editor" | "viewer";
      };
      this.userService.createUser({ id, name, email, role });
      return { status: 201, body: { message: "User created" } };
    } catch (err) {
      return { status: 400, body: { error: (err as Error).message } };
    }
  }
}
