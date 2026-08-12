//4.Write a nodejs program to demonstarte custom module of student marks calculation*/
const marks=require("./marks.js")
let total=marks.calTotal(50,60,70)
let avg=marks.calAvg(total)
console.log(`Total marks of three subject=${total}`)
console.log(`Percentage=${avg}`)