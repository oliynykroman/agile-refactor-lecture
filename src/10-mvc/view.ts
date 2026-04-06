// Concept: MVC Pattern — view.ts
// Status: ARCHITECTURAL — View layer (display only)
//
// The View is responsible only for displaying data.
// It receives data from the Controller and renders it.
// It has no knowledge of business rules or data storage.
// In a terminal app, "rendering" means printing to the console.

import { Task } from "./model";

export class TaskView {
  renderTaskList(tasks: Task[]): void {
    console.log("\n=== Task List ===");
    if (tasks.length === 0) {
      console.log("  (no tasks yet)");
    } else {
      for (const task of tasks) {
        const status = task.completed ? "[x]" : "[ ]";
        console.log(`  ${status} #${task.id} — ${task.title}`);
      }
    }
    console.log("=================\n");
  }

  renderMessage(message: string): void {
    console.log(`> ${message}`);
  }
}
