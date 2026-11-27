import { Diffusion, InverseDiffusion, CascadedDiffusion } from "../../index.js";
import { randomBytes } from "crypto";

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n NEWS Multi-Modular Diffusion Example \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n Available Block Size Range: 12 to 512 bytes. Only Block size with at least two factors in the range 3 to 32 are selected \n');

console.log('\n Following Are Randomly Selected: {NEWS function}, {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');

/* Array whose elements represent number of bytes to choose from.
users may use any number of bytes they desire as long as it contains
 factors in the range 3 to 32. The more the factors in that range the better.
*/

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


// The elements in byteList is selected at random and assigned to numOfBytes
const numOfBytes = byteList[Math.floor(Math.random() * byteList.length)];

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Structured input. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

/* Random number in the range 0 to n-1 where n is input length (number of bytes).
Used to dynamically assign a 1 to the input consisting of all zero to demonstrate avalanche.
*/
let randomPos = Math.floor(Math.random() * numOfBytes);

// Random value(byte) in the range 1 to 255
let randomVal = Math.floor(Math.random() * 256)+1;
// structured input consisting of all zeros except a single nonzero value (dynamically assigned). Each value of the input is 8-bit.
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
let newsMMD_Obj, newsMMD_InvObj;
let diffusedResult, recoveredInput;

// ##########################
if(newsFunc==='NorthDiffusion'){
    newsInv='InverseNorthDiffusion';
    
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
    newsMMD_Obj = new CascadedDiffusion(newsD_Obj, 'fwd', 256, 's', 0);
    newsMMD_InvObj = new CascadedDiffusion(newsD_InvObj, 'rev', 256, 's', 0);

  diffusedResult = newsMMD_Obj.diffuse(input);
  recoveredInput = newsMMD_InvObj.diffuse(diffusedResult);
    
}else if(newsFunc==='EastDiffusion'){
    newsInv='InverseEastDiffusion';
    
 newsD_Obj = new Diffusion.EastDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsMMD_Obj = new CascadedDiffusion(newsD_Obj, 'fwd', 256, 's', 0);
    newsMMD_InvObj = new CascadedDiffusion(newsD_InvObj, 'rev', 256, 's', 0);

  diffusedResult = newsMMD_Obj.diffuse(input);
  recoveredInput = newsMMD_InvObj.diffuse(diffusedResult);

}else if(newsFunc==='WestDiffusion'){
    newsInv='InverseWestDiffusion';
    
 newsD_Obj = new Diffusion.WestDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsMMD_Obj = new CascadedDiffusion(newsD_Obj, 'fwd', 256, 's', 0);
    newsMMD_InvObj = new CascadedDiffusion(newsD_InvObj, 'rev', 256, 's', 0);

  diffusedResult = newsMMD_Obj.diffuse(input);
  recoveredInput = newsMMD_InvObj.diffuse(diffusedResult);

}else if(newsFunc==='SouthDiffusion'){
    newsInv='InverseSouthDiffusion';
    
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's',);

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsMMD_Obj = new CascadedDiffusion(newsD_Obj, 'fwd', 256, 's', 0);
    newsMMD_InvObj = new CascadedDiffusion(newsD_InvObj, 'rev', 256, 's', 0);

  diffusedResult = newsMMD_Obj.diffuse(input);
  recoveredInput = newsMMD_InvObj.diffuse(diffusedResult);

}

console.log(` Position of nonzero byte in input: ${randomPos} - zero-indexed  \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: ${input}`);

console.log(`\n Forward direction: [ function: ${newsFunc}, cascade: multi-modular diffusion ]\n`);
console.log(`output: ${diffusedResult}`);

console.log(`\n Reversed direction: [ function: ${newsInv}, cascade: multi-modular diffusion ]\n`);
console.log(`recovered input: ${recoveredInput}`);






console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random Input using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
// unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

let newsD_Obj_1, newsD_InvObj_1;
let newsMMD_Obj_1, newsMMD_InvObj_1;
let diffusedResult_1, recoveredInput_1;

// ##########################
if(newsFunc==='NorthDiffusion'){
    
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');

 newsMMD_Obj_1 = new CascadedDiffusion(newsD_Obj_1, 'fwd', 256, 's', 0);
    newsMMD_InvObj_1 = new CascadedDiffusion(newsD_InvObj_1, 'rev', 256, 's', 0);

  diffusedResult_1 = newsMMD_Obj_1.diffuse(input_1);
  recoveredInput_1 = newsMMD_InvObj_1.diffuse(diffusedResult_1);

}else if(newsFunc==='EastDiffusion'){
    
    newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');

 newsMMD_Obj_1 = new CascadedDiffusion(newsD_Obj_1, 'fwd', 256, 's', 0);
    newsMMD_InvObj_1 = new CascadedDiffusion(newsD_InvObj_1, 'rev', 256, 's', 0);

  diffusedResult_1 = newsMMD_Obj_1.diffuse(input_1);
  recoveredInput_1 = newsMMD_InvObj_1.diffuse(diffusedResult_1);

}else if(newsFunc==='WestDiffusion'){
    
    newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');

 newsMMD_Obj_1 = new CascadedDiffusion(newsD_Obj_1, 'fwd', 256, 's', 0);
    newsMMD_InvObj_1 = new CascadedDiffusion(newsD_InvObj_1, 'rev', 256, 's', 0);

  diffusedResult_1 = newsMMD_Obj_1.diffuse(input_1);
  recoveredInput_1 = newsMMD_InvObj_1.diffuse(diffusedResult_1);

}else if(newsFunc==='SouthDiffusion'){
    
    newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');
 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');

 newsMMD_Obj_1 = new CascadedDiffusion(newsD_Obj_1, 'fwd', 256, 's', 0);
    newsMMD_InvObj_1 = new CascadedDiffusion(newsD_InvObj_1, 'rev', 256, 's', 0);

  diffusedResult_1 = newsMMD_Obj_1.diffuse(input_1);
  recoveredInput_1 = newsMMD_InvObj_1.diffuse(diffusedResult_1);

}
console.log(`input: \n ${input_1} \n`);

console.log(`\n Forward direction: [ function: ${newsFunc}, cascade: multi-modular diffusion ]\n`);
console.log(`output: \n ${diffusedResult_1} \n`);

console.log(`\n Reversed direction: [ function: ${newsInv}, cascade: multi-modular diffusion ]\n`);
console.log(`recovered input: \n ${recoveredInput_1} \n`);




// ────────────────────────────────────────────────

console.log('\n Bit grouping used - forward direction: \n');
console.log(newsMMD_Obj.schedule);

console.log('\n Bit grouping used - reversed direction: \n');
console.log(newsMMD_InvObj.schedule);

console.log(`\n Group length: ${newsMMD_Obj.schedule.length}`);

