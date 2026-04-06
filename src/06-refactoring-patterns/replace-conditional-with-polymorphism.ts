// Concept: Common Refactoring Patterns — Replace Conditional with Polymorphism
// Status: DEMONSTRATION — shows before and after
//
// When you find yourself branching on a "type" field to decide behavior,
// consider replacing it with a polymorphic class hierarchy.
// Each class handles its own behavior — no central switch/if needed.

// ─── BEFORE: type-based conditionals ────────────────────────────────────────

interface Employee {
  name: string;
  type: "fulltime" | "parttime" | "contractor";
  hoursWorked: number;
  hourlyRate: number;
}

function calculatePayBefore(employee: Employee): number {
  if (employee.type === "fulltime") {
    return employee.hoursWorked * employee.hourlyRate;
  } else if (employee.type === "parttime") {
    return employee.hoursWorked * employee.hourlyRate * 0.8;
  } else if (employee.type === "contractor") {
    return employee.hoursWorked * employee.hourlyRate * 1.2;
  }
  throw new Error("Unknown employee type");
}

// Problem: every new employee type requires changing calculatePay.
// This violates the Open/Closed Principle — open for extension, closed for modification.

// ─── AFTER: polymorphism ─────────────────────────────────────────────────────

interface PayableEmployee {
  name: string;
  calculatePay(): number;
}

class FullTimeEmployee implements PayableEmployee {
  constructor(
    public name: string,
    private hoursWorked: number,
    private hourlyRate: number
  ) {}

  calculatePay(): number {
    return this.hoursWorked * this.hourlyRate;
  }
}

class PartTimeEmployee implements PayableEmployee {
  private static readonly PART_TIME_RATE_MULTIPLIER = 0.8;

  constructor(
    public name: string,
    private hoursWorked: number,
    private hourlyRate: number
  ) {}

  calculatePay(): number {
    return this.hoursWorked * this.hourlyRate * PartTimeEmployee.PART_TIME_RATE_MULTIPLIER;
  }
}

class ContractorEmployee implements PayableEmployee {
  private static readonly CONTRACTOR_RATE_MULTIPLIER = 1.2;

  constructor(
    public name: string,
    private hoursWorked: number,
    private hourlyRate: number
  ) {}

  calculatePay(): number {
    return this.hoursWorked * this.hourlyRate * ContractorEmployee.CONTRACTOR_RATE_MULTIPLIER;
  }
}

// The processing function is now simple and doesn't need to know about types:
export function processPayroll(employees: PayableEmployee[]): void {
  for (const employee of employees) {
    const pay = employee.calculatePay();
    console.log(`${employee.name}: $${pay}`);
  }
}

// ✅ Adding a new employee type = adding a new class, not changing existing code
// ✅ Each class owns its own pay calculation logic
// ✅ No conditional branching on type in the main logic

export { FullTimeEmployee, PartTimeEmployee, ContractorEmployee };
