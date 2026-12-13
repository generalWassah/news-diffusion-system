import { NewsBase } from "../newsbase.js";

class CascadedDiffusion extends NewsBase {

  constructor(diffInstance, direc = 'fwd', modulus = 256, pif = 's', palestineIndex = 0) {
    
    super(modulus, pif, palestineIndex);
    
    if (!diffInstance || typeof diffInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion or mode instance");
    }
    this.diffInstance = diffInstance;
   
    if (!(typeof direc === 'string')) {
      throw new Error("diffusion direction must be a string with either 'fwd' or 'rev' as value ");
    }
    
    this.schedule = [];
    this.direc = direc;
    this.palestineIndex = palestineIndex;
    this.pif = pif;
  }
  
  diffuse(data) {
    if (!(data instanceof Uint8Array)) {
      data = new Uint8Array(data);
    }
/*
    if (data.length !== 60) {
      throw new Error("Input must be exactly 480 bits (60 bytes)");
    }
*/
    
    let bitStream = data;
    const dLen = data.length;
    
    if(this.direc.toUpperCase() === 'FWD'){
    this.schedule = this.#getValidRForBytes(dLen);
    }else if(this.direc.toUpperCase() === 'REV'){
      this.schedule = this.#getValidRForBytes(dLen).reverse();
    }else{
      throw new Error("Invalid diffusion direction: accepted values are 'fwd' or 'rev' ");
    }
    
    for (const r of this.schedule) {
      
      if (dLen*8 % r !== 0) {
        throw new Error(`${dLen*8} not divisible by ${r}`);
      }
      
      const blocks = this.#_splitBits(bitStream, r);
      
      // set Palestine index fix
      this.diffInstance.setPIF(this.pif);
      
      // set palestineIndex
      this.diffInstance.setPalestineIndex(this.palestineIndex);
      
      let diffusedBlocks;
      
      if(r >= 3 && r <= 32){
      // dynamically change modulus
      this.diffInstance.setModulo(2 ** r);
         diffusedBlocks =
        this.diffInstance.diffuse(blocks);
      }
      
     // console.log(`\n r: ${r}, n: ${diffusedBlocks.length}: ${diffusedBlocks}`);
      
      bitStream = this.#_combineBits(diffusedBlocks, r);
    }

    return bitStream;
    
  }

  #_splitBits(bytes, r) {

  let TypedArray;

  if (r <= 8) TypedArray = Uint8Array;
  else if (r <= 16) TypedArray = Uint16Array;
  else TypedArray = Uint32Array;

  const blocks = [];
  let buffer = 0;
  let bufferLength = 0;

  const mask = 2 ** r;

  for (let i = 0; i < bytes.length; i++) {
    buffer = buffer * 256 + bytes[i];
    bufferLength += 8;

    while (bufferLength >= r) {
      const shift = bufferLength - r;

      const value =
        Math.floor(buffer / (2 ** shift)) % mask;

      blocks.push(value);

      bufferLength -= r;
      buffer = buffer % (2 ** bufferLength);
    }
  }

  return new TypedArray(blocks);
}

  #_combineBits(blocks, r) {

  const bytes = [];
  let buffer = 0;
  let bufferLength = 0;

  for (let i = 0; i < blocks.length; i++) {

    buffer = buffer * (2 ** r) + blocks[i];
    bufferLength += r;

    while (bufferLength >= 8) {

      const shift = bufferLength - 8;

      const value =
        Math.floor(buffer / (2 ** shift)) % 256;

      bytes.push(value);

      bufferLength -= 8;
      buffer = buffer % (2 ** bufferLength);
    }
  }

  return new Uint8Array(bytes);
}
  
  /**
 * Returns all factors of (bytes * 8) that are between 3 and 32 inclusive,
 * sorted in increasing order.
 * 
 * @param {number} bytesLen - number of bytes (e.g. 15, 30, 45, 60, 120, 180…)
 * @returns {number[]} Array of valid r values (3 ≤ r ≤ 32) that divide the total bits
 */
   #getValidRForBytes(bytesLen) {
  if (!Number.isInteger(bytesLen) || bytesLen <= 0) {
    throw new Error("bytesLen must be a positive integer");
  }

  const totalBits = bytesLen * 8;

  const factors = [];

  // Check every integer from 3 to 32
  for (let r = 3; r <= 32; r++) {
    if (totalBits % r === 0) {
      factors.push(r);
    }
  }

  return factors; // already sorted because we loop from low to high
}
  
}

export { CascadedDiffusion };