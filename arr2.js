// Sorting an array in ascending or descending order by making a function 

let num=[24,46,73,23,53,100]

let compare= (a,b) => {
    return b-a;
 }

num.sort(compare)
console.log(num)

// Splice and slice
num.splice(2,3,111,222,18)
console.log(num)

num.reverse();
console.log(num)

// For each loop
num.forEach((element) =>{
    console.log(element+1);
})

console.log("Mapping creates a new array");
num.map((value) => {
    console.log(value)
})
let num2=num.filter((a) =>{
    return a>100
})
console.log(num2)
