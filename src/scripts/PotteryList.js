import { usePottery } from "./PotteryCatalog.js" // "Must get the items to be sold from PotteryCatalog module"

// Define and export a PotteryList function.
// The PotteryList function must get the items to be sold from the PotteryCatalog.js module.
// The PotteryList function must convert each object in the array to an HTML representation string. Use the following template to generate the representations.

export const PotteryList = () => {
    const pieces = usePottery ();      // had to confirm this, using for dot notation when converting pottery objects to html in next section

    // now converting each piece to html -- return not a const, otherwise always returns same value!
    return pieces.map (p => `
<section class="pottery" id="pottery--1">
  <h2 class="pottery__shape">Mug</h2>
  <div class="pottery__properties">
    Item weighs 3 grams and is 6 cm in height
  </div>
  <div class="pottery__price">Price is $20</div>
</section>`);
        return sales.join('\n');
}