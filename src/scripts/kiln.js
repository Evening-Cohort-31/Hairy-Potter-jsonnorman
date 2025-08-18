// Define and export a function named firePottery that is responsible for acting as a kiln.
// Must accept an object representing a piece && a number specifying the tempature
export const firePottery = (piece, temperature) => {

// The function must add a new property of fired with the value of true to the object (boolean)
    piece.fired = true

// The function must add a new property of cracked to the object (above 2200 degrees cracked = true, below 2200 cracked = false).
    if (temperature > 2200) {
        piece.cracked = true
    } else {
        piece.cracked = false
    }
    return piece

}