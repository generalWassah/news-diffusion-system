import { Diffusion, InverseDiffusion} from "../../index.js";
import { randomBytes } from "crypto";

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n XOR Diffusion Example \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

const numOfBytes = Math.floor(Math.random() * 512)+3;

console.log('\n Available Block Size Range: 3 to 512 bytes \n');

console.log('\n Following Are Randomly Selected: {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Structured Input. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

/* Random number in the range 0 to n-1 where n is input length (number of bytes).
Used to dynamically changw a single byte of the input consisting of all zero with a 1 to demonstrate avalanche.
*/
let randomPos = Math.floor(Math.random() * numOfBytes);
let randomVal = Math.floor(Math.random() * 256);
// Structured input consisting of all zeros except a single nonzero value (dynamically assigned). Each value of the input is 8-bit.
const input = new Uint8Array(numOfBytes).fill(0);
 input[randomPos]   = randomVal;  


const xorD_Obj = new Diffusion.XorDiffusion(2, 's',);

const xorD_InvObj = new InverseDiffusion.InverseXorDiffusion(256, 's');

const diffusedResult = xorD_Obj.diffuse(input);

const recoveredInput = xorD_InvObj.diffuse(diffusedResult);

console.log(` Position of nonzero byte in input: ${randomPos} - zero-indexed \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: \n ${input} \n`);

console.log(`\n Forward direction: [ function: XorDiffusion ]\n`);
console.log(`output: \n ${diffusedResult} \n`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion ]\n`);
console.log(`recovered input: \n ${recoveredInput} \n`);

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random Input Using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

// unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

const xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
const xorD_InvObj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');

const diffusedResult_1 = xorD_Obj_1.diffuse(input_1);

const recoveredInput_1 = xorD_InvObj_1.diffuse(diffusedResult_1);

console.log(`input: \n ${input_1} \n`);

console.log(`\n Forward direction: [ function: XorDiffusion ]\n`);
console.log(`output: \n ${diffusedResult_1} \n`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion ]\n`);
console.log(`recovered input: \n ${recoveredInput_1} \n`);


