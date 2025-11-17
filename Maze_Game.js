//console.log("hello world")
const prompt= require("prompt-sync")()
const name=prompt("Enter your name: ")
console.log("Hello ",name," welcome to our game!") //+ also works, but u need to handle spaces

const shouldWePlay = prompt('Do you want to play? ')

if (shouldWePlay.toLowerCase() === "yes") {
    // Game logic
    const leftOrRight = prompt("You enter a maze, do you want to go left or right? ")
    if (leftOrRight === "left") {
        console.log("You go left and see a bridge...")
        const cross = prompt("Do you want to cross the bridge? ").toLowerCase()
        if (cross === "yes" || cross === "y" || cross === "okay") {
            console.log("You cross but the bridge was weak and broke and you fell. You lost...")
        } else {
            console.log("Good choice... You win")
        }
    } else {
        console.log("You go right and fall off a cliff...")
    }
} else if (shouldWePlay.toLowerCase() === "no") {
    console.log("Okay :(")
} else {
    console.log("Invalid input...")
} 