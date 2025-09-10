// Create a program that generates a random number representing a diceroll. The number should bebetween 1 and 6.
let dice = Math.floor(Math.random()*6)+1;
console.log(dice);

// Create an object representing a car that stores the following properties for the car: name,model,color. Print the car’sname.

const car = {
    name: "Maruti Suzuki",
    model:"Maruti Suzuki Dzire",
    color:"white",
};
console.log(car.name);



// Qs3.Create an object Person with their name,ageand city.Edit their city’s original value to change it to “NewYork”. Add a new property country and set it to the United States.
const Person ={
    name:"Nikita",
    age :21,
    city:"parola",
};
Person.city= "New York";
Person.country ="United States";
console.log(Person);
