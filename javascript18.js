   const readline = require('readline/promises');
   const { stdin: input, sdout: output } = require('process');
async function vertailelukuja() {
    const rl = readline.createInterface({ input, output });
   
    const x = 8;
    const y = 9;

   rl.close();
   

    if (x > y) {
     console.log("Suurempi:", x);
    } else if (y > x) {
     console.log("Suurempi:", y);
    }   else {
        console.log("Yhtä suuret luvut");
    }
     }

vertailelukuja();

const sana = "innostunutsonni"
const toisinpain = sana.split("").reverse().join("");

if (sana === toisinpain) {
    console.log("on toisinpäin eli palindromi");
}   else {
    console.log("ei ole palindromi");
}