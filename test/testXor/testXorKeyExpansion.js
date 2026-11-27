import { Diffusion, DiffusionModes, CascadedDiffusion, KeyExpansion } from "../../index.js";
import { randomBytes } from "crypto";

// Key Generation
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log(`Key Expansion with XOR diffusion`);
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
  console.log('\n Key Expansion Using Simple XOR Diffusion ');
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

const vigKey = new Uint8Array(randomBytes(32));
const xorD_Obj = new Diffusion.XorDiffusion(2, 's');
const keyGen = new KeyExpansion(xorD_Obj);

const palKeyRange = Math.floor(Math.random()*(1024 - 32 + 1)) + 32;
const palKey = keyGen.expandKey(vigKey, palKeyRange);

console.log('\n [ function: XorDiffusion ]');
console.log(`\n Vigènere key length: ${vigKey.length} bytes`);
console.log(`\n Vigènere Key: \n \n${vigKey}`);

console.log(`\n Target key length: ${palKey.length} bytes`);
console.log(`\n Expanded Key: \n \n ${palKey}`);


console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`Key Expansion Using XOR Diffusion Modes`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

let xorModeIndex = Math.floor(Math.random() * 6)+1;
let xorModeFunc = "";

const modeFuncs = {
    1: 'InwardMode',
    2: 'OutwardMode',
    3: 'RightwardMode',
    4: 'RightwardReversedMode',
    5: 'LeftwardMode',
    6: 'LeftwardReversedMode'
};

xorModeFunc = modeFuncs[xorModeIndex];
let xorD_Obj_1, xorDMode_Obj, keyGen_Obj;
let palKey_1;

if(xorModeFunc==='InwardMode'){
     xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
     xorDMode_Obj = new DiffusionModes.InwardMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}else if(xorModeFunc==='OutwardMode'){
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
    xorDMode_Obj = new DiffusionModes.OutwardMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}else if(xorModeFunc==='RightwardMode'){
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
    xorDMode_Obj = new DiffusionModes.RightwardMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}else if(xorModeFunc==='RightwardReversedMode'){
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
    xorDMode_Obj = new DiffusionModes.RightwardReversedMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}else if(xorModeFunc==='LeftwardMode'){
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
    xorDMode_Obj = new DiffusionModes.LeftwardMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}else if(xorModeFunc==='LeftwardReversedMode'){
    xorD_Obj_1 = new Diffusion.XorDiffusion(2, 's');
    xorDMode_Obj = new DiffusionModes.LeftwardReversedMode(xorD_Obj_1);
     keyGen_Obj = new KeyExpansion(xorDMode_Obj);
     palKey_1 = keyGen_Obj.expandKey(vigKey, palKeyRange);
}

console.log(`\n [ function: XorDiffusion, mode: ${xorModeFunc} ]`);

console.log(`\n Vigènere key length: ${vigKey.length} bytes`);
console.log(`\n Vigènere Key: \n \n ${vigKey}`);

console.log(`\n Target Key length: ${palKey_1.length} bytes`);
console.log(`\n Expanded Key: \n \n ${palKey_1}`);




