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
function caesarCipher(text, shift) {
    return text
    .split('')
    .map(char => {
        // Check if character is a letter
        if (char.match(/[a-zA-Z]/)) {
            // Determine if uppercase or lowercase
            const isUpperCase = char === char.toUpperCase();
            
            // Convert to uppercase for calculation
            const upperChar = char.toUpperCase();
            
            // Get character code (A=65, B=66, etc.)
            const charCode = upperChar.charCodeAt(0);
            
            // Shift the character (A-Z is 65-90, so subtract 65 to get 0-25)
            const shiftedCode = ((charCode - 65 + shift) % 26 + 26) % 26 + 65;
            
            // Convert back to character
            const shiftedChar = String.fromCharCode(shiftedCode);
            
            // Return in original case
            return isUpperCase ? shiftedChar : shiftedChar.toLowerCase();
        }
        // Return non-letter characters unchanged
        return char;
    }).join('');
}

// exercise E: analyse array
function analyseArray(array) {
    const average = array.reduce((accu, current) => accu + current, 0) / array.length
    const min = Math.min(...array)
    const max = Math.max(...array)
    const length = array.length
    return {average, min, max, length}
}

export { sum, capitalise, reverseString, calculator, caesarCipher, analyseArray};
export default sum;