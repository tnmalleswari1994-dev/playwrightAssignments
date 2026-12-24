function getNumberType(number) {
    if (number > 0) {
        return "Positive";
    } else if (number < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

let number = 10;

console.log(getNumberType(number)); 


console.log(getNumberType(5));  
console.log(getNumberType(-8));  
console.log(getNumberType(0));   