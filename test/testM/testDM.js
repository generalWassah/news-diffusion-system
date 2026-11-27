import { Diffusion, InverseDiffusion, DiffusionModes } from "../../index.js";
import { randomBytes } from "crypto";

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log('\n Diffusion Modes Example \n');
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n Available Block Size Range: 3 to 512 bytes \n');

console.log('\n Following Are Randomly Selected: {NEWS Diffusion Functions}, {NEWS Diffusion Modes}, {Block size in Bytes}, {Value of nonzero byte in the Structured input}, {Position of nonzero byte in the Structured input} \n');


const numOfBytes = Math.floor(Math.random() * 512)+3;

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

let newsD_Obj, newsD_InvObj;
let newsDMode_Obj, newsDMode_InvObj;
let diffusedResult, recoveredInput;

if(newsModeFunc==='InwardMode'){
    newsModeInv='OutwardMode';
  if(newsFunc==='NorthDiffusion'){
      newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.OutwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.OutwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.OutwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.OutwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
}else if(newsModeFunc==='OutwardMode'){
    newsModeInv='InwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.InwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.InwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.InwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.InwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
    
}else if(newsModeFunc==='RightwardMode'){
    newsModeInv='RightwardReversedMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
}else if(newsModeFunc==='RightwardReversedMode'){
    newsModeInv='RightwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.RightwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
}else if(newsModeFunc==='LeftwardMode'){
    newsModeInv='LeftwardReversedMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardReversedMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
}else if(newsModeFunc==='LeftwardReversedMode'){
    newsModeInv='LeftwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj);

 newsDMode_InvObj = new DiffusionModes.LeftwardMode(newsD_InvObj);
    
 diffusedResult = newsDMode_Obj.diffuse(input);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }// news
}// parent ifs

console.log(` Position of nonzero byte in input: ${randomPos} - zero-indexed \n`);
console.log(`Value of nonzero byte in input: ${randomVal} \n`);
console.log(`input: \n ${input}`);

console.log(`\n Forward Direction: [ function: ${newsFunc}, mode: ${newsModeFunc} ]\n`);
console.log(`output: \n ${diffusedResult}`);

console.log(`\n Reversed Direction: [ function: ${newsInv}, mode: ${newsModeInv} ]\n`);
console.log(`recovered input \n: ${recoveredInput}`);





console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`\n Random input using randomBytes from 'crypto' library. Block size: ${numOfBytes}-bytes = ${numOfBytes*8}-bits \n`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

// unstructured (random) input consisting of random numbers generated using randomBytes() of the crypto library. Each element of the input is 8-bit.
const input_1 = new Uint8Array(randomBytes(numOfBytes));

let newsD_Obj_1, newsD_InvObj_1;
let newsDMode_Obj_1, newsDMode_InvObj_1;
let diffusedResult_1, recoveredInput_1;

if(newsModeFunc==='InwardMode'){
    newsModeInv='OutwardMode';
  if(newsFunc==='NorthDiffusion'){
      newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.InwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.OutwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.InwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.OutwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.InwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.OutwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput = newsDMode_InvObj.diffuse(diffusedResult);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.InwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.OutwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
}else if(newsModeFunc==='OutwardMode'){
    newsModeInv='InwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.OutwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.InwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.OutwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.InwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.OutwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.InwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.OutwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.InwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
    
}else if(newsModeFunc==='RightwardMode'){
    newsModeInv='RightwardReversedMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
}else if(newsModeFunc==='RightwardReversedMode'){
    newsModeInv='RightwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.RightwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
}else if(newsModeFunc==='LeftwardMode'){
    newsModeInv='LeftwardReversedMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardReversedMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
}else if(newsModeFunc==='LeftwardReversedMode'){
    newsModeInv='LeftwardMode';
    if(newsFunc==='NorthDiffusion'){
        newsInv='InverseNorthDiffusion';
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseNorthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='EastDiffusion'){
      newsInv='InverseEastDiffusion';
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseEastDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='WestDiffusion'){
      newsInv='InverseWestDiffusion';
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseWestDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }else if(newsFunc==='SouthDiffusion'){
      newsInv='InverseSouthDiffusion';
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsD_InvObj_1 = new InverseDiffusion.InverseSouthDiffusion(256, 's');
    
 newsDMode_Obj_1 = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 newsDMode_InvObj_1 = new DiffusionModes.LeftwardMode(newsD_InvObj_1);
    
 diffusedResult_1 = newsDMode_Obj_1.diffuse(input_1);

 recoveredInput_1 = newsDMode_InvObj_1.diffuse(diffusedResult_1);
  }// news
}// parent ifs
console.log(`input: \n ${input_1}`);

console.log(`\n Forward Direction: [ function: ${newsFunc}, mode: ${newsModeFunc} ]\n`);
console.log(`Output: \n ${diffusedResult_1}`);

console.log(`\n Reversed Direction: [ function: ${newsInv}, mode: ${newsModeInv} ]\n`);
console.log(`Recovered input: \n ${recoveredInput_1} `);

