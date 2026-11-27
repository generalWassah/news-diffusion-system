import { Diffusion, InverseDiffusion, DiffusionModes, CascadedDiffusion } from "../../index.js";
import { randomBytes } from "crypto";

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n XOR Diffusion: Multi-Group XOR Diffusion Example with Diffusion Modes \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n Available Block Size Range: 3 to 512 bytes \n');

console.log('\n Following Are Randomly Selected: {XOR Diffusion Modes}, {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');

// byteList length: 233
const byteList = [
12, 15, 18, 20, 21, 24, 27, 28,
30, 32, 33, 35, 36, 39, 40, 42,
44, 45, 48, 50, 51, 52, 54, 55,
56, 57, 60, 63, 64, 65, 66, 68,
69, 70, 72, 75, 76, 77, 78, 80,
81, 84, 85, 87, 88, 90, 91, 92,
93, 95, 96, 98, 99, 100, 102, 104,
105, 108, 110, 112, 114, 115, 116, 117,
119, 120, 124, 125, 126, 128, 130, 132,
133, 135, 136, 138, 140, 143, 144, 145,
147, 150, 152, 153, 154, 155, 156, 160,
161, 162, 165, 168, 170, 171, 174, 175,
176, 180, 182, 184, 186, 187, 189, 190,
192, 195, 196, 198, 200, 203, 204, 207,
208, 209, 210, 216, 217, 220, 221, 224,
225, 228, 230, 231, 232, 234, 238, 240,
242, 243, 247, 248, 250, 252, 253, 255,
256, 260, 261, 264, 266, 270, 272, 273,
275, 276, 279, 280, 285, 286, 288, 290,
294, 297, 299, 300, 304, 306, 308, 310,
312, 315, 319, 320, 322, 323, 324, 325,
330, 336, 338, 340, 341, 342, 345, 348,
350, 351, 352, 357, 360, 364, 368, 372,
374, 375, 377, 378, 380, 384, 390, 391,
392, 396, 399, 400, 403, 405, 406, 408,
414, 416, 418, 420, 425, 432, 434, 435,
437, 440, 442, 448, 450, 456, 459, 460,
462, 464, 465, 468, 475, 476, 480, 483,
486, 493, 494, 496, 500, 504, 506, 510,
512
];

const numOfBytes = byteList[Math.floor(Math.random() * byteList.length)];

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Structured input. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

let randomPos = Math.floor(Math.random() * numOfBytes);
let randomVal = Math.floor(Math.random() * 256);

const input = new Uint8Array(numOfBytes).fill(0);
 input[randomPos] = randomVal;

let xorModeIndex = Math.floor(Math.random() * 6)+1;
let xorModeFunc = "";
let xorModeInv = "";

const modeFuncs = {
    1: 'InwardMode',
    2: 'OutwardMode',
    3: 'RightwardMode',
    4: 'RightwardReversedMode',
    5: 'LeftwardMode',
    6: 'LeftwardReversedMode'
};

xorModeFunc = modeFuncs[xorModeIndex];

let xorD_Obj, xorDInv_Obj;
let xorDMode_Obj, xorDMode_InvObj;
let xorMGD_Obj, xorMGD_InvObj;
let diffusedResult, recoveredInput;




if(xorModeFunc==='InwardMode'){
    xorModeInv='OutwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.InwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.OutwardMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
    
}else if(xorModeFunc==='OutwardMode'){
    xorModeInv='InwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.OutwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.InwardMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
   
}else if(xorModeFunc==='RightwardMode'){
    xorModeInv='RightwardReversedMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.RightwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.RightwardReversedMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
  
}else if(xorModeFunc==='RightwardReversedMode'){
    xorModeInv='RightwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.RightwardReversedMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.RightwardMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
    
}else if(xorModeFunc==='LeftwardMode'){
    xorModeInv='LeftwardReversedMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.LeftwardMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.LeftwardReversedMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
  
}else if(xorModeFunc==='LeftwardReversedMode'){
    xorModeInv='LeftwardMode';
    
    xorD_Obj = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj = new DiffusionModes.LeftwardReversedMode(xorD_Obj);
    
    xorDMode_InvObj = new DiffusionModes.LeftwardMode(xorDInv_Obj);
    
    xorMGD_Obj = new CascadedDiffusion(xorDMode_Obj, 'fwd', 2, 's', 0);

    xorMGD_InvObj = new CascadedDiffusion(xorDMode_InvObj, 'rev', 2, 's', 0);
    
    diffusedResult = xorMGD_Obj.diffuse(input);

    recoveredInput = xorMGD_InvObj.diffuse(diffusedResult);
  
}


console.log(` Position of nonzero byte in input: ${randomPos} - zero-indexed \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: \n ${input}`);

console.log(`\n Forward direction: [ function: XorDiffusion, mode: ${xorModeFunc}, cascade: Multi-Group XOR ]\n`);
console.log(`output: \n ${diffusedResult}`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion, mode: ${xorModeInv}, cascade: Multi-Group XOR ]\n`);
console.log(`recovered input \n: ${recoveredInput}`);



console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random input using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

// Unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

let xorD_Obj_1, xorDInv_Obj_1;
let xorDMode_Obj_1, xorDMode_InvObj_1;
let xorMGD_Obj_1, xorMGD_InvObj_1;
let diffusedResult_1, recoveredInput_1;

if(xorModeFunc==='InwardMode'){
    xorModeInv='OutwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.InwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.OutwardMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
      
}else if(xorModeFunc==='OutwardMode'){
    xorModeInv='InwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.OutwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.InwardMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
   
}else if(xorModeFunc==='RightwardMode'){
    xorModeInv='RightwardReversedMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.RightwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
    
}else if(xorModeFunc==='RightwardReversedMode'){
    xorModeInv='RightwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.RightwardMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
   
}else if(xorModeFunc==='LeftwardMode'){
    xorModeInv='LeftwardReversedMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.LeftwardMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
   
}else if(xorModeFunc==='LeftwardReversedMode'){
    xorModeInv='LeftwardMode';
    
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');

    xorDInv_Obj_1 = new InverseDiffusion.InverseXorDiffusion(2, 's');
    
    xorDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(xorD_Obj_1);
    
    xorDMode_InvObj_1 = new DiffusionModes.LeftwardMode(xorDInv_Obj_1);
    
    xorMGD_Obj_1 = new CascadedDiffusion(xorDMode_Obj_1, 'fwd', 2, 's', 0);

    xorMGD_InvObj_1 = new CascadedDiffusion(xorDMode_InvObj_1, 'rev', 2, 's', 0);
    
    diffusedResult_1 = xorMGD_Obj_1.diffuse(input_1);

    recoveredInput_1 = xorMGD_InvObj_1.diffuse(diffusedResult_1);
   
}

console.log(`input: \n ${input_1}`);

console.log(`\n Forward direction: [ function: XorDiffusion, mode: ${xorModeFunc}, type: Multi-Group XOR ]\n`);
console.log(`output: \n ${diffusedResult_1}`);

console.log(`\n Reversed direction: [ function: InverseXorDiffusion, mode: ${xorModeInv}, type: Multi-Group XOR ]\n`);
console.log(`recovered input \n: ${recoveredInput_1}`);




// ────────────────────────────────────────────────

console.log('\n Bit grouping used - forward direction: \n');
console.log(xorMGD_Obj.schedule);

console.log('\n Bit grouping used - reversed direction: \n');
console.log(xorMGD_InvObj.schedule);

console.log(`\n Group length: ${xorMGD_Obj.schedule.length}`);


