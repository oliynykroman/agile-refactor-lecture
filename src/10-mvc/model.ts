// Concept: MVC Pattern — model.ts
// Status: ARCHITECTURAL — Model layer (data and state)
//
// The Model stores the application's data and state.
// It has no knowledge of the View or how data is displayed.
// It can notify observers when data changes (here, simplified with a callback).

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export class TaskModel {
  private tasks: Task[] = [];
  private nextId = 1;
  private onChange: (() => void) | null = null;

  setChangeListener(listener: () => void): void {
    this.onChange = listener;
  }

  addTask(title: string): void {
    this.tasks.push({ id: this.nextId++, title, completed: false });
    this.onChange?.();
  }

  completeTask(id: number): void {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.completed = true;
      this.onChange?.();
    }
  }

  getTasks(): Task[] {
    return [...this.tasks];
  }
}
