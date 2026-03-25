function palindrome(myString){
    var input = myString.replace(/[^A-Z0-9]/ig, "").toLowerCase()
    var reverseinput = input.split("").reverse().join("")
    if (input === reverseinput){
        document.write("<div>" + myString + " is a palindrome" + "</div>")
    }
    else{
        document.write("<div>" + myString + " is not a palindrome" + "</div>")
    }
}
myString = prompt("Enter the string to check for palindrome: ")
palindrome(myString)