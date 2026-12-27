function Person(name, age){
    this.name = name;
    this.age = age;
}

function Car(make, model){
    this.make = make;
    this.model = model;
}

let myCar = new Car("Toyota", "Corolla");
console.log(myCar);

let myNewCar = new Car("Honda", "Civic");
console.log(myNewCar);


function Tea(type){
    this.type = type;
    this.describe = function(){
        return `this is a cup of ${this.type}`;
    };
}

let lemonTea = new Tea("lemon tea");
console.log(lemonTea.describe());





function Animal(species){
    this.species = species;
}


Animal.prototype.sound = function(){
    return `this is a ${this.species} and it makes a sound`;
}

let dog = new Animal("dog");
console.log(dog.sound());



function Drink(name){
    if(!new.target){
        throw new Error("Drink() must be called with new");
    }
    this.name = name;
}
let tea = new Drink("tea");
console.log(tea)

let coffee = new Drink("coffee");
console.log(coffee)
