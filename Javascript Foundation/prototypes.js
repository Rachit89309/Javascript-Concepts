let computer = {
  cpu: 12,
};

let lenovo = {
  screen: "HD",
  __proto__: computer,
};
let tomHardware = {};

console.log(`computer`, computer.__proto__); // Object
console.log(`lenovo`, lenovo.__proto__); // Object


let genericCar = {
  tyres: 4,
};

let tesla = {
  driver : "AI"
};

Object.setPrototypeOf(tesla, genericCar);
console.log(`tesla`, tesla); 
console.log(`tesla`, genericCar); 
console.log(`tesla`, Object.getPrototypeOf(tesla)); 



const object = {};
object.foo = 42;

console.log(object.hasOwnProperty("foo"));
// Expected output: true

console.log(object.hasOwnProperty("toString"));
// Expected output: false

console.log(object.hasOwnProperty("hasOwnProperty"));
// Expected output: false