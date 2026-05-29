function reverseString(str) {
  let chars = str.split("");

  let reversed = "";
  for (let i = chars.length - 1; i >= 0; i--) {
    reversed += chars[i];
  }
  console.log("Reversed String: " + reversed);
  return reversed;
}

function isPalindrome(str) {
  let reversed = reverseString(str);

  if (str === reversed) {

    return true;

  } else {

    return false;
  }
}

console.log("Is 'madam' a palindrome? " + isPalindrome("madam"));   
console.log("Is 'racecar' a palindrome? " + isPalindrome("racecar"));
console.log("Is 'hello' a palindrome? " + isPalindrome("hello"));   
console.log("Is 'level' a palindrome? " + isPalindrome("level"));   