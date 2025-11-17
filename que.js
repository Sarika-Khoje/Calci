// Number guessing Game

let randomNumber = Math.floor(Math.random() * 100) + 1;
let guess;
let attempts=0;

while(true){
    guess=parseInt(prompt("Enter a number between 1 to 100: "));
    attempts++;

if(guess>randomNumber){
    alert("Too High,Try Again")
}
else if(guess<randomNumber){
    alert("Too Low,Try Again")
}
else{
    alert(`🎉 Correct! The number was ${randomNumber}. You guessed it in ${attempts} tries\n.Your score is: `,100-attempts);  
}
}
