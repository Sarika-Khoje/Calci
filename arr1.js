// Arrays are Mutable 
let marks = [45,76,98,65]

console.log(typeof marks)

// Updating
marks[2]=100
console.log(marks)

// Adding
marks[4]=38;
console.log(marks)

// Printing with the help of for loop
for(let i=0;i<marks.length;i++){
    console.log(marks[i])
}

// Array Methods

// Changing array to string 
let b = marks. toString()
console.log(typeof b)

console.log(marks.join("_"))

console.log(marks.pop(), marks) // pop returns the popped element
console.log(marks.push(56), marks) // Returns the new array length

console.log(marks.shift(),marks) //Removes an element from start of an array
console.log(marks.unshift(52),marks) // Adds an element to start of an array

delete marks[1]
console.log(marks)// Array length can't be affected

marks.sort()
console.log(marks); // It modifyies original array by sorting alphabetically

