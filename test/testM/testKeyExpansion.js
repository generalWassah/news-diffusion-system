import { Diffusion, InverseDiffusion, DiffusionModes, CascadedDiffusion, KeyExpansion } from "../../index.js";
import { randomBytes } from "crypto";

console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');
console.log(`Key Expansion Examples`);
console.log('\n%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n');

console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`Key Expansion Using NEWS Diffusion Functions`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

const vigKey = new Uint8Array(randomBytes(32));
const palKeyRange = Math.floor(Math.random()*(1024 - 32 + 1)) + 32;

let newsIndex = Math.floor(Math.random() * 4)+1;
let newsFunc = "";
let newsInv = "";

const funcs = {
    1: 'NorthDiffusion',
    2: 'EastDiffusion',
    3: 'WestDiffusion',
    4: 'SouthDiffusion',
};

newsFunc = funcs[newsIndex];

let newsD_Obj, newsD_InvObj, keyGen_Obj;
let palKey;

// ##########################
if(newsFunc==='NorthDiffusion'){
    
 newsD_Obj = new Diffusion.NorthDiffusion(256, 's',);

    keyGen_Obj = new KeyExpansion(newsD_Obj);
 
    palKey = keyGen_Obj.expandKey(vigKey, palKeyRange);

 }else if(newsFunc==='EastDiffusion'){
    newsD_Obj = new Diffusion.EastDiffusion(256, 's',);

    keyGen_Obj = new KeyExpansion(newsD_Obj);
 
    palKey = keyGen_Obj.expandKey(vigKey, palKeyRange);

}else if(newsFunc==='WestDiffusion'){
    newsD_Obj = new Diffusion.WestDiffusion(256, 's',);

    keyGen_Obj = new KeyExpansion(newsD_Obj);
 
    palKey = keyGen_Obj.expandKey(vigKey, palKeyRange);

}else if(newsFunc==='SouthDiffusion'){
    newsD_Obj = new Diffusion.SouthDiffusion(256, 's',);

    keyGen_Obj = new KeyExpansion(newsD_Obj);
 
    palKey = keyGen_Obj.expandKey(vigKey, palKeyRange);

}

console.log(`\n Vigènere key length: ${vigKey.length}-bytes`);
console.log(`\n Vigènere Key: \n \n${vigKey}`);

console.log(`\n [ function: ${newsFunc} ]`);

console.log(`\n Target key length: ${palKey.length} bytes`);
console.log(`\n Expanded Key: \n ${palKey}`);


console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');
console.log(`Key Expansion Using NEWS Diffusion Modes`);
console.log('\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n');

let newsModeIndex = Math.floor(Math.random() * 6)+1;
let newsModeFunc = "";

const modeFuncs = {
    1: 'InwardMode',
    2: 'OutwardMode',
    3: 'RightwardMode',
    4: 'RightwardReversedMode',
    5: 'LeftwardMode',
    6: 'LeftwardReversedMode'
};

newsModeFunc = modeFuncs[newsModeIndex];
let newsD_Obj_1, newsD_InvObj_1, keyGen_Obj_1;
let palKey_1;

let newsDMode_Obj;

if(newsModeFunc==='InwardMode'){
  if(newsFunc==='NorthDiffusion'){
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');
      
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
  
}else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');
    
 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
    
  }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
      
  }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.InwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
      
    }// news
}else if(newsModeFunc==='OutwardMode'){
    
    if(newsFunc==='NorthDiffusion'){
        
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.OutwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }// news
    
}else if(newsModeFunc==='RightwardMode'){
    
    if(newsFunc==='NorthDiffusion'){
        
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
      }else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
          
        }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
            
        }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
            
        }// news
}else if(newsModeFunc==='RightwardReversedMode'){
    
    if(newsFunc==='NorthDiffusion'){
        
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
 }else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
     
 }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
     
 }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.RightwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
    palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
     
 }// news
}else if(newsModeFunc==='LeftwardMode'){
    
    if(newsFunc==='NorthDiffusion'){
        
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
    }// news
}else if(newsModeFunc==='LeftwardReversedMode'){
    
    if(newsFunc==='NorthDiffusion'){
        
 newsD_Obj_1 = new Diffusion.NorthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
        
      }else if(newsFunc==='EastDiffusion'){
      
 newsD_Obj_1 = new Diffusion.EastDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
          
      }else if(newsFunc==='WestDiffusion'){
      
 newsD_Obj_1 = new Diffusion.WestDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
        palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
          
      }else if(newsFunc==='SouthDiffusion'){
      
 newsD_Obj_1 = new Diffusion.SouthDiffusion(256, 's');

 newsDMode_Obj = new DiffusionModes.LeftwardReversedMode(newsD_Obj_1);

 keyGen_Obj_1 = new KeyExpansion(newsDMode_Obj);
 
          palKey_1 = keyGen_Obj_1.expandKey(vigKey, palKeyRange);
      }// news
}// parent ifs


console.log(`\n Vigènere key length: ${vigKey.length} bytes`);
console.log(`\n Vigènere Key: \n \n ${vigKey}`);

console.log(`\n [ function: ${newsFunc}, mode: ${newsModeFunc} ]`);

console.log(`\n Target key length: ${palKey_1.length}-bytes`);
console.log(`\n Expanded Key: \n ${palKey_1}`);




