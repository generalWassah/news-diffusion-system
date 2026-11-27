import { Diffusion, InverseDiffusion, DiffusionModes } from "../../index.js";
import { randomBytes } from "crypto";


console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n XOR Diffusion Mode Example \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n Available Block Size Range: 3 to 512 bytes \n');

console.log('\n Following Are Randomly Selected: {XOR Diffusion Modes}, {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');


const numOfBytes = Math.floor(Math.random() * 512)+3;

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Structured input. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');


/* Random number in the range 0 to n-1 where n is input length (number of bytes).
Used to dynamically assign a 1 to the input consisting of all zero to demonstrate avalanche.
*/
let randomPos = Math.floor(Math.random() * numOfBytes);
let randomVal = Math.floor(Math.random() * 256);

// structured input consisting of all zeros except a single nonzero value (dynamically assigned). Each value of the input is 8-bit.
const input = new Uint8Array(numOfBytes).fill(0);
 input[randomPos]   = randomVal;

let newsModeIndex = Math.floor(Math.random() * 6)+1;
let newsModeFunc = "";
let newsModeInv = "";

const modeFuncs = {
    1: 'InwardMode',
    2: 'OutwardMode',
    3: 'RightwardMode',
    4: 'RightwardReversedMode',
    5: 'LeftwardMode',
    6: 'LeftwardReversedMode'
};

newsModeFunc = modeFuncs[newsModeIndex];

let xorD_Obj, xorDInv_Obj;
let xorDMode_Obj, xorDMode_InvObj;
let diffusedResult, recoveredInput;

if(newsModeFunc==='InwardMode'){
    newsModeInv='OutwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.InwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.OutwardMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
    
}else if(newsModeFunc==='OutwardMode'){
    newsModeInv='InwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.OutwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.InwardMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
    
}else if(newsModeFunc==='RightwardMode'){
    newsModeInv='RightwardReversedMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.RightwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.RightwardReversedMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
   
}else if(newsModeFunc==='RightwardReversedMode'){
    newsModeInv='RightwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.RightwardReversedMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.RightwardMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
   
}else if(newsModeFunc==='LeftwardMode'){
    newsModeInv='LeftwardReversedMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.LeftwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.LeftwardReversedMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
   
}else if(newsModeFunc==='LeftwardReversedMode'){
    newsModeInv='LeftwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.LeftwardReversedMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.LeftwardMode(xorDInv_Obj);
    
    diffusedResult = xorDMode_Obj.diffuse(input);

    recoveredInput = xorDMode_InvObj.diffuse(diffusedResult);
   
}


console.log(` Position of nonzero byte in input: ${randomPos} - zero-indexed \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: \n ${input}`);

console.log(`\n Forward direction: [ function: XorDiffusion, mode: ${newsModeFunc} ]\n`);
console.log(`output: \n ${diffusedResult}`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion, mode: ${newsModeInv} ]\n`);
console.log(`recovered input \n: ${recoveredInput}`);



console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random input using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

// unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

let xorD_Obj_1, xorDInv_Obj_1;
let xorDMode_Obj_1, xorDMode_InvObj_1;
let diffusedResult_1, recoveredInput_1;

if(newsModeFunc==='InwardMode'){
    newsModeInv='OutwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.InwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.OutwardMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
    
}else if(newsModeFunc==='OutwardMode'){
    newsModeInv='InwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.OutwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.InwardMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
   
}else if(newsModeFunc==='RightwardMode'){
    newsModeInv='RightwardReversedMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.RightwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
   
}else if(newsModeFunc==='RightwardReversedMode'){
    newsModeInv='RightwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.RightwardMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
   
}else if(newsModeFunc==='LeftwardMode'){
    newsModeInv='LeftwardReversedMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.LeftwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
   
}else if(newsModeFunc==='LeftwardReversedMode'){
    newsModeInv='LeftwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.LeftwardMode(xorDInv_Obj_1);
    
    diffusedResult_1 = xorDMode_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorDMode_InvObj_1.diffuse(diffusedResult_1);
   
}

console.log(`input: \n ${input_1}`);

console.log(`\n Forward direction: [ function: XorDiffusion, mode: ${newsModeFunc} ]\n`);
console.log(`output: \n ${diffusedResult_1}`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion, mode: ${newsModeInv} ]\n`);
console.log(`recovered input \n: ${recoveredInput_1}`);

