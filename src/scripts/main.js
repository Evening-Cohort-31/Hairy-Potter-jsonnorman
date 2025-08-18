// Imports go first
import { makePottery } from "./PotteryWheel.js";
import { firePottery } from "./kiln.js";
import { toSellOrNotToSell, usePottery } from "./PotteryCatalog.js";
import { PotteryList } from "./PotteryList.js";


// Make 5 pieces of pottery at the wheel
let mug = makePottery("Mug", 1, 3);
let vase = makePottery("Vase", 3, 8);
let bowl = makePottery("Bowl", 2, 2);
let pipe = makePottery("Pipe", 1, 1);
let pitcher = makePottery("Pitcher", 3, 6);

// console.log(mug) //testing
// console.log(vase)  //testing

// Fire each piece of pottery in the kiln
firePottery(mug,2200)
firePottery(vase,2300)
firePottery(bowl,1700)
firePottery(pipe,1600)
firePottery(pitcher,2200)

// console.log(mug) //testing
// console.log(firePottery(vase,2300)) //testing

// Determine which ones should be sold, and their price

toSellOrNotToSell(mug)
toSellOrNotToSell(vase)
toSellOrNotToSell(bowl)
toSellOrNotToSell(pipe)
toSellOrNotToSell(pitcher)

// console.log(mug) // testing
// console.log(toSellOrNotToSell(mug)). // testing difference

// Invoke the component function that renders the HTML list
const updatedCatalog = usePottery()
const potteryHTML = PotteryList (updatedCatalog)

const container = document.querySelector(".potteryList")
    container.innerHTML = potteryHTML