import { Diffusion, InverseDiffusion} from "../../index.js";
import { randomBytes } from "crypto";

// The elements in byteList is selected at random and assigned to numOfBytes
const numOfBytes = Math.floor(Math.random() * 512)+3;

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n Basic Diffusion Example Using The NEWS Diffusion Functions \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n Available Block Size Range: 3 to 512 bytes \n');

console.log('\n Following Are Randomly Selected: {NEWS Diffusion Function}, {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Structured Input. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

/* Random number in the range 0 to n-1 where n is input length (number of bytes).
Used to dynamically change a single byte of the input consisting of all zero with a nonzero value to demonstrate avalanche.
*/
let randomPos = Math.floor(Math.random() * numOfBytes);

// Random value(byte) in the range 1 to 255
let randomVal = Math.floor(Math.random() * 256)+1;
// Structured input consisting of all zeros except a single nonzero value (dynamically assigned). Each value of the input is 8-bit.
const input = new Uint8Array(numOfBytes).fill(0);
 input[randomPos]   = randomVal;  

let newsIndex = Math.floor(Math.random() * 4)+1;
let newsFunc = "";
let newsInv = "";

const funcs = {
    1: 'NorthDiffusion',
    2: 'EastDiffusion',
    3: 'WestDiffusion',
    4: 'SouthDiffusion'
};

newsFunc = funcs[newsIndex];

let newsD_Obj, newsD_InvObj;
let diffusedResult, recoveredInput;

// ##########################
if(newsFunc==='NorthDiffusion'){
    newsInv='InverseNorthDiffusion';
    
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
    diffusedResult = newsD_Obj.diffuse(input);

 recoveredInput = newsD_InvObj.diffuse(diffusedResult);
}else if(newsFunc==='EastDiffusion'){
    newsInv='InverseEastDiffusion';
    
 newsD_Obj = new Diffusion.EastDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 diffusedResult = newsD_Obj.diffuse(input);

 recoveredInput = newsD_InvObj.diffuse(diffusedResult);

}else if(newsFunc==='WestDiffusion'){
    newsInv='InverseWestDiffusion';
    
 newsD_Obj = new Diffusion.WestDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 diffusedResult = newsD_Obj.diffuse(input);

 recoveredInput = newsD_InvObj.diffuse(diffusedResult);

}else if(newsFunc==='SouthDiffusion'){
    newsInv='InverseSouthDiffusion';
    
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 diffusedResult = newsD_Obj.diffuse(input);

 recoveredInput = newsD_InvObj.diffuse(diffusedResult);

}


console.log(`Position of nonzero byte in input: ${randomPos} - zero-indexed \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: \n ${input} \n`);

console.log(`\n Forward direction: [ function: ${newsFunc} ]\n`);
console.log(`output: \n ${diffusedResult} \n`);

console.log(`\n Reversed direction: [ function: ${newsInv} ]\n`);
console.log(`recovered input: \n ${recoveredInput} \n`);




console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random Input using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

// unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

let newsD_Obj_1, newsD_InvObj_1;
let diffusedResult_1, recoveredInput_1;

// ##########################
if(newsFunc==='NorthDiffusion'){
    
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');

 diffusedResult_1 = newsD_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsD_InvObj_1.diffuse(diffusedResult_1);
    
}else if(newsFunc==='EastDiffusion'){
    
    newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');

 diffusedResult_1 = newsD_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsD_InvObj_1.diffuse(diffusedResult_1);

}else if(newsFunc==='WestDiffusion'){
    
    newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');

 diffusedResult_1 = newsD_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsD_InvObj_1.diffuse(diffusedResult_1);

}else if(newsFunc==='SouthDiffusion'){
    
    newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');

 diffusedResult_1 = newsD_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsD_InvObj_1.diffuse(diffusedResult_1);

}
console.log(`input: \n ${input_1} \n`);

console.log(`\n Forward direction: [ function: ${newsFunc} ]\n`);
console.log(`output: \n ${diffusedResult_1} \n`);

console.log(`\n Reversed direction: [ function: ${newsInv} ]\n`);
console.log(`recovered input: \n ${recoveredInput_1} \n`);


