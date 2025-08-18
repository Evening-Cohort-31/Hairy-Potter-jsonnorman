// Define a variable in the module to have the value of the primary key for each piece of pottery. It should have an initial value of 1.
let potteryId = 1

// Define and export a function named makePottery
// The makePottery function must accept the following values as input (i.e. it needs parameters), in the following order.
// Shape of the piece of pottery (e.g. "Mug", "Platter"), Weight of the piece (e.g. 1, 5), Height of the piece (e.g. 3, 7)
export const makePottery = (shape, weight, height) => {
    const pottery = {
        shape: shape,
        weight: weight,
        height: height,
        id: potteryId
    }

// The makePottery function must return an object with the properties on it (shape, weight, height, and id that increnents each time invoked)
    potteryId++    // Should increment Id each time
    return pottery
}

