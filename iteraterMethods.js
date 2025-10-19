
let cities = ["Paris", "Tokyo", "New York", "Sydney", "London"];
cities.forEach(city => console.log(city.toUpperCase()));


let numbers = [1, 2, 3, 4, 5];
let squares = numbers.map(num => num * num);
console.log(squares);


let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80);
console.log(highScores);



let favoriteFood = ["pizza", "sushi", "tacos", "burger", "pasta", "salad"];
let foundFood = favoriteFood.find(food => food.length > 4);
let foodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(foundFood);
console.log(foodIndex);
