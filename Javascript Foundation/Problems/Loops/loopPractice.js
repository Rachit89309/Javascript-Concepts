/*
1. Write a 'for' loo that loops through the array `["green tea", "black tea", "chai", "oolong tea"]` and stops the loop when it finds "chai".
Store all teas before "chai" in a new array named 'selectedTeas'. 
*/

let teas = ["green tea", "black tea", "chai", "oolong tea"]
let selectedTeas = []
for(let i = 0; i < teas.length; i++){
    if(teas[i] === "chai"){
        break;
    }
    selectedTeas.push(teas[i])

}
console.log(selectedTeas);



/*
2. Write a 'for' loop that loops through the array `["London", "New York", "Paris", "Berlin"]` and skips "Paris".
Store the other cities in a new array named 'visitedCities'. 
*/
let cities = ["London", "New York", "Paris", "Berlin"];
let visitedCities = []
for(let j = 0; j < cities.length; j++){
    if(cities[j] === "Paris"){
        continue;
    }
    visitedCities.push(cities[j])
}
console.log(visitedCities);


/*
3. Use a 'for-of' loop to iterate through the array `[1, 2, 3, 4, 5]` and stop when the number "4" is found. Store the numbers before '4' in an array named 'smallNumbers'.
*/

let numbers = [1, 2, 3, 4, 5]
let smallNumbers = []
for (const num of numbers) {
    if(num === 4){
        break;
    }
    smallNumbers.push(num)
    
}
console.log(smallNumbers);

/*
4. Use a 'for-of' loop to iterate through the array `["chai", "green tea", "herbal tea", "black tea"]` and skip "herbal tea".
Store the other teas in an array named 'preferredTeas'.
*/

let teaTypes = ["chai", "green tea", "herbal tea", "black tea"]
let preferredTeas = []

for (const tea of teaTypes) {
    if(tea === "herbal tea"){
        continue
    }
    preferredTeas.push(tea)
    
}
console.log(preferredTeas);


/*
5. Use a 'for-of' loop to loop through an object containing city populations.
Stop the loop when the population of "Berlin" is found and store all previous citites populations in a new object nambed 'cityPopulations'.
let citiesPopulation = {
"London" : 8900000,
"New York" : 8400000,
"Paris" : 2200000,
"Berlin" : 3500000
};
*/

// CONCEPT 1: Object (key-value pairs). Key = city ka naam, Value = population
let citiesPopulation = {
  "London": 8900000,
  "New York": 8400000,   // key me space hai, isliye quotes zaroori hain
  "Paris": 2200000,
  "Berlin": 3500000,
};

// CONCEPT 2: Khali (empty) object, jisme hum baad me data bharenge
let cityPopulations = {};

// CONCEPT 3: Object.keys() -> saari keys ka array deta hai
console.log(Object.keys(citiesPopulation));
// ["London", "New York", "Paris", "Berlin"]

// CONCEPT 4: Object.values() -> saari values ka array deta hai
console.log(Object.values(citiesPopulation));
// [8900000, 8400000, 2200000, 3500000]

// CONCEPT 5: for...in loop -> object ki har KEY par ek-ek karke chalta hai
for (const city in citiesPopulation) {
    console.log(city);                      // key print hoti hai: London, New York...

    // CONCEPT 6: Dot notation vs Bracket notation
    console.log(citiesPopulation.city);     // undefined (galat tarika, dekho neeche)
    console.log(citiesPopulation[city]);    // value milti hai (sahi tarika)

    // CONCEPT 7: Object me dynamic key add karna (ek object se doosre me copy)
    cityPopulations[city] = citiesPopulation[city];

    // CONCEPT 8: Condition (if) + == comparison
    // CONCEPT 9: break -> loop ko beech me hi rok deta hai
    if (city == "Paris") {
        break;
    }
}

// Loop ke baad naya object print
console.log(cityPopulations);
// { London: 8900000, 'New York': 8400000, Paris: 2200000 }



/*
6. Use a 'for-in' loop to loop through an object containing city populations.
Skip any city with a population below 3 million and store the rest in a new object named 'largeCities'.

let worldCities = {
"Sydney" : 5000000,
"Tokyo" : 9000000,
"Berlin" : 3500000,
"Paris" : 2200000
}
*/

let worldCities = {
  Sydney: 5000000,
  Tokyo: 9000000,
  Berlin: 3500000,
  Paris: 2200000,
};
let largeCities = {}

for (const city in worldCities) {
    if(worldCities[city] <3000000){
        continue;
    }  
    largeCities[city] = worldCities[city]    
}
console.log(largeCities);



/*
7. Write a 'forEach' loop that iterates through the array `["earl grey", "green tea", "chai", "oolong tea"]`.
Stop the loop when "chai" is found, and store all previous tea types in an array named 'availableTeas'.
*/

let teaCollection = ["earl grey", "green tea", "chai", "oolong tea"];
let availableTeas = []
teaCollection.forEach(tea => {
    if(tea === "chai"){
        return;
    }
    availableTeas.push(tea);   
});
console.log(availableTeas);



/*
8. Write a 'forEach' loop that iterates through the array `["Berlin", "Tokyo", "Sydney", "Paris"]`.
Skip "Sydney" and store the other cities in a new array named 'traveledCities'.
*/

let cityCollection = ["Berlin", "Tokyo", "Sydney", "Paris"];
let traveledCities = []

cityCollection.forEach(city => {
    if(city === "Sydney"){
        return;
    }
    traveledCities.push(city)
    
});
console.log(traveledCities);



/*
9. Write a 'for' loop that iterates through the array `[2, 5, 7, 9]`.
Skip the value '7' and multiply the rest by 2. Store the results in a new array named 'doubleNumbers'.
*/

let myNumbers = [2, 5, 7, 9]
let doubleNumbers = []
for(let i = 0; i < myNumbers.length; i++){
    if(myNumbers[i] === 7){
        continue;
    }
    doubleNumbers.push(myNumbers[i] * 2)
}
console.log(doubleNumbers);



/*
10. Use a 'for-of' loop to iterate through the array '["chai", "green tea", "black tea", "jaismine tea", "herbal tea"]' and stop when the length of the current tea name is greater than 10. 
Store the teas iterated over in an array named 'shortTeas'.
*/

let myTeas = ["chai", "green tea", "black tea", "jaismine tea", "herbal tea"];
let shortTeas = []
for (const tea of myTeas) {
    if(tea.length > 10){
        break
    }
    shortTeas.push(tea)
    
}
console.log(shortTeas);

