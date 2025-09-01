// tutorial
function sum(a, b) {
    return a + b;
}

// exercise A: capitalise
function capitalise(text) {
    return text.toUpperCase();
}
// exercise B: reverseString
function reverseString(text) {
    return text.split('').reverse().join('');
}

// exercise C: calculator
const calculator = {
    add: function(a, b) {
        return a + b
    } ,
    subtract: function(a, b) {
        return a - b
    } ,
    multiply: function(a, b) {
        return a * b
    } ,
    divide: function(a, b) {
        return a / b
    } 
}

// exercise D: caesar cipher

// exercise E: analyse array
export { sum, capitalise, reverseString, calculator };
export default sum;