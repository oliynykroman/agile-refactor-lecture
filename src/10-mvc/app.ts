// Concept: MVC Pattern — app.ts
// Status: ARCHITECTURAL — wires Model, View, and Controller together
//
// This file is the entry point. It:
// 1. Creates the Model (data storage)
// 2. Creates the View (display logic)
// 3. Creates the Controller (coordination)
// 4. Simulates user interactions through the Controller
//
// In a real app, user input would come from HTTP requests, a CLI, or a UI.
// Here we simulate it directly to keep the example small and educational.
//
// Run with: npm start  (or: npx tsx src/10-mvc/app.ts)

import { TaskModel } from "./model";
import { TaskView } from "./view";
import { TaskController } from "./controller";

// 1. Create Model
const model = new TaskModel();

// 2. Create View
const view = new TaskView();

// 3. Create Controller (wires model and view together)
const controller = new TaskController(model, view);

// 4. Simulate user interactions
console.log("=== MVC Demo: Task Manager ===\n");

controller.addTask("Write unit tests");
controller.addTask("Refactor order service");
controller.addTask("Review pull request");

controller.completeTask(1);
controller.completeTask(2);

controller.addTask("Deploy to staging");

controller.showAllTasks();

// Expected output:
// Task added: "Write unit tests"       → model updates, view re-renders
// Task added: "Refactor order service" → model updates, view re-renders
// Task added: "Review pull request"    → model updates, view re-renders
// Task #1 marked as complete.          → model updates, view re-renders
// Task #2 marked as complete.          → model updates, view re-renders
// Task added: "Deploy to staging"      → model updates, view re-renders
// Final list shown by showAllTasks()
