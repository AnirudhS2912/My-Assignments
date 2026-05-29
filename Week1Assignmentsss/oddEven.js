function isOddOrEven(num) {

  let result;

  if (num % 2 === 0) {
    result = "Even";
  } else {
    result = "Odd";
  }

  return result;
}
console.log(isOddOrEven(10)); 
console.log(isOddOrEven(7));  
console.log(isOddOrEven(0));  
