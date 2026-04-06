// Concept: MVC Pattern — controller.ts
// Status: ARCHITECTURAL — Controller layer (coordination)
//
// The Controller handles user actions and coordinates the Model and View.
// It translates user intent into model updates and triggers view refreshes.
// It does NOT store data (that's the Model's job) or format display (that's the View's job).

import { TaskModel } from "./model";
import { TaskView } from "./view";

export class TaskController {
  constructor(
    private readonly model: TaskModel,
    private readonly view: TaskView
  ) {
    // When the model changes, refresh the view automatically
    this.model.setChangeListener(() => this.refreshView());
  }

  addTask(title: string): void {
    if (!title.trim()) {
      this.view.renderMessage("Task title cannot be empty.");
      return;
    }
    this.model.addTask(title.trim());
    this.view.renderMessage(`Task added: "${title.trim()}"`);
  }

  completeTask(id: number): void {
    this.model.completeTask(id);
    this.view.renderMessage(`Task #${id} marked as complete.`);
  }

  showAllTasks(): void {
    this.view.renderTaskList(this.model.getTasks());
  }

  private refreshView(): void {
    this.view.renderTaskList(this.model.getTasks());
  }
}
