class Human {
  public name = "";
  public age = 0;
  private email = "";

  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
  }
}

class Student extends Human {
  private studentId = "";

  constructor(name: string, age: number, email: string, studentId: string) {
    super(name, age, email);
    this.studentId = studentId;
  }

  getStudentDetails(): string {
    return `${this.getDetails()}, Student ID: ${this.studentId}`;
  }
}

const student = new Student("Alice", 20, "alice@example.com", "S12345");

abstract class Animal {
  legs: number;
  constructor(legs: number) {
    this.legs = legs;
  }

  move() {
    console.log(`The animal moves with ${this.legs} legs.`);
  }
}

class Dog extends Animal {
  constructor() {
    super(4);
  }

  move() {
    console.log("The dog runs on four legs.");
  }
}

class Cat extends Animal {
  constructor() {
    super(4);
  }
  move() {
    console.log("The cat walks gracefully on four legs.");
  }
}

class Spider extends Animal {
  constructor() {
    super(8);
  }
}

const bob = new Dog();
bob.move();
const tarantula = new Spider();
tarantula.move();
