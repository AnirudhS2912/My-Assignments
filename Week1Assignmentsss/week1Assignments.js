function checkNumberType(num) {
 
  let result;

  if (num > 0) {
    result = "Positive number";
  } else if (num < 0) {
    result = "Negative number";
  } else {
    result = "Neutral (zero)";
  }


  return result;
}

console.log(checkNumberType(10));   
console.log(checkNumberType(-5));   
console.log(checkNumberType(0));    
