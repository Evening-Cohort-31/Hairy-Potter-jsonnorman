// Define a variable in the module with a value of an empty array. This array will store pottery that will be sold. Do not export this array
const potteryCatalog = []

// Define and export a function named toSellOrNotToSell that is responsible for determining if a piece of pottery should be sold
// The toSellOrNotToSell function must accept a pottery object as input
// If weight of piece >= 6 then + price property with a value of 40
// If the weight of piece is < 6 then + a price property with a value of 20
// If the piece of pottery is cracked, do not add a price property to it
// If the pottery is not cracked, add the object to the module-level array of items to be sold.

// Kept running into issues with trying to check everything at once with &&'s so made it a if in a if
export const toSellOrNotToSell = (piece) => {
    if (!piece.cracked){
        if (piece.weight >= 6) {
        piece.price = 40
    }
        else {
        piece.price = 20
    }
    potteryCatalog.push(piece)
}
    return piece // Return the augmented object.
    
}

// Define and export a function named usePottery returns a copy of the array of items to be sold. Recall which global javascript function creates a deep copy of values.
export const usePottery = () => {
    const copyPotteryCatalog = structuredClone(potteryCatalog)
    return copyPotteryCatalog
}