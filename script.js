function palindrome(myString) {
    // incase if any special characters or spaces are given in input that has to be removed.
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase();

//to check plaindrome or not the string needs to be reversed so we are reserving it by splitting and joining it

       var reversedinput =  input.split('').reverse().join('')
    
     // checking for pelindrome
    if (input === reversedInput) {
        document.write("<div>" + myString + " is a palindrome <div>")
    }
    else {
        document.write("<div>" + myString + " is not a palindrome <div>")
    }
}
function isPalindrome(str) {
    // Convert the string to lowercase and remove non-alphanumeric characters
    let cleanedStr = str.toLowerCase().replace(/[^a-z0-9]/g, '');

    // Reverse the cleaned string
    let reversedStr = cleanedStr.split('').reverse().join('');

    // Check if the original cleaned string is equal to the reversed string
    return cleanedStr === reversedStr;
}

// Example usage:
let input = "A man, a plan, a canal: Panama";
if (isPalindrome(input)) {
    console.log(input + " is a palindrome");
} else {
    console.log(input + " is not a palindrome");
}
// invoking function
palindrome("madam")
