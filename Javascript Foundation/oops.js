let car = {
  make: "Toyota",
  model: "Corolla",
  year: 2020,
  start: function () {
    return `${this.make} car got started in ${this.year}`;
  },
};
console.log(car.start());

function Person(name, age) {
  this.name = name;
  this.age = age;
}

let John = new Person("John", 30);
console.log(John.name);
console.log(John.age);

// Prototypal chain
function Animal(type) {
  this.type = type;
}

Animal.prototype.sound = function () {
  return `this is a ${this.type} and it makes a sound`;
};

Array.prototype.hitesh = function () {
  return `Custom method ${this}`;
};

let myArray = [1, 2, 3, 4, 5];
console.log(myArray.hitesh());

class Vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }

  start() {
    return `${this.model} is a car from ${this.make} and it got started`;
  }
}

class Car extends Vehicle {
  drive() {
    return `${this.make} : This an inheritance example`;
  }
}

let myCar = new Car("Toyota", "Corolla");
console.log(myCar.start());
console.log(myCar.drive());

let vehOne = new Vehicle("Tata", "Nexon");
console.log(vehOne.make); // "Tata"

// Encapsulation - restrict the direct access to some of an object's components, which can prevent the accidental modification of data.

class BankAccount {
  #balance = 0; // private field
  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= this.#balance) {
      this.#balance -= amount;
      return true;
    }
    return false;
  }

  getBalance() {
    return `${this.#balance}`;
  }
}

let account = new BankAccount();
console.log(account.getBalance());

// Abstraction - hiding the complex implementation details and showing only the essential features of the object.

class CoffeeMachine {
  start() {
    // call database
    // filter value
    return `Coffee machine started`;
  }

  brewCoffee() {
    // complex calculation
    return `Brewing coffee...`;
  }

  pressButton() {
    let msgOne = this.start();
    let msgTwo = this.brewCoffee();
    return `${msgOne} and ${msgTwo}`;
  }
}

let myMachine = new CoffeeMachine();
// console.log(myMachine.start());
// console.log(myMachine.brewCoffee());
console.log(myMachine.pressButton());

// Polymorphism - the ability of an object to take on many forms. It allows objects of different classes to be treated as objects of a common superclass.

class Bird {
  fly() {
    return `Bird is flying`;
  }
}

class Penguin extends Bird {
  fly() {
    return `Penguin can't fly`;
  }
}

class Sparrow extends Bird {
  fly() {
    return `Sparrow is flying`;
  }
}

let myBird = new Bird();
console.log(myBird.fly());

let myPenguin = new Penguin();
console.log(myPenguin.fly());

let mySparrow = new Sparrow();
console.log(mySparrow.fly());

// Static methods - A static method is a method that belongs to the class itself rather than to instances of the class. It can be called directly on the class without creating an instance.

class Calculator {
  static add(a, b) {
    return a + b;
  }
}

// let miniCalculator = new Calculator();
// console.log(miniCalculator.add(5, 10));

console.log(Calculator.add(5, 10)); // Output: 15

// Getters and Setters - Getters and setters are special methods that allow you to define how to access and modify the properties of an object. They provide a way to encapsulate the internal state of an object and control how it is accessed or modified.

class Employee {
    #salary;
  constructor(name, salary) {
    if(salary < 0){
        throw new Error("Salary cannot be negative");
    }
    this.name = name;
    this.#salary = salary;
  }

  get salary() {
    return this.#salary;
  }

  set salary(value) {
    if (value < 0) {
      console.log("invalid salary");
    } else {
      this.#salary = value;
      console.log("Salary updated successfully");
    }
  }
}

let emp = new Employee("John", 50000);
console.log(emp.salary);
// console.log(emp.#salary);

emp.salary = 60000;
console.log(emp.salary);

