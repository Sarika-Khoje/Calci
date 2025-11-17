// String Methods
// String is immutable

let name = "Sarika";
console.log("Length of string is: ",name.length)
console.log("Uppercase: ",name.toUpperCase())
console.log("Lowercase: ",name.toLowerCase())
console.log("Replacing: ",name.replace("Sar","Ras"))
console.log("Slicing: ",name.slice(0,4))
console.log("Slicing: ",name.slice(2))

let friend = "Sakshi";
console.log(name.concat(" is a friend of ",friend))

// Trim to remove starting and end spaces
let friend1 = "     Swara     ";
console.log(friend1.trim())

// Printing string with the help of for loop
for (let i=0;i<name.length;i++){
    console.log(name[i])
}