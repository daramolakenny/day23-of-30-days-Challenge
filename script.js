// Greet function
function greet(name){
    return `Hello ${name}!`;
}

console.log(greet("Esther"));
console.log(greet("Ireoluwa"));

// add function
function add(a,b){
    return a + b;
}

let result = add(5, 10);
console.log(result);

// Discount function
function calculateDiscount(price, percent){
    return (price * percent) / 100;
}

console.log(calculateDiscount(2500, 30));

// isAdult function
function isAdult(age){
    return age >= 18;
}

if(isAdult >= 18){
    console.log("True");
} else if(isAdult < 18){
    console.log("False");
}

console.log(isAdult(30));

// function with default parameter
function divide(a = 100, b =20){
    return a / b;
}

console.log(divide());