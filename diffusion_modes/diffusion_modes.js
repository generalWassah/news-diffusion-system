import { NewsBase } from "../newsbase.js";

class OutwardMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {
   if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    if (n < 2) {
      throw new Error("Minimum input length is 2");
    }

    if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }
    
    const result = new data.constructor(data);

    const maxIter = Math.floor(n / 2);
    let start = maxIter - 1;
    let end = maxIter + 1;

    if (n % 2 === 1) {
      end++;
    }

    let iter = maxIter;

    while (iter > 0) {

      const chunk = result.slice(start, end);
      
      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }
      
      const diffusedChunk =
        this.diffusion.diffuse(chunk);

      result.set(diffusedChunk, start);

      start--;
      end++;
      iter--;
    }

    return result;
  }
}


/* *** *** *** *** *** *** *** */
class InwardMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {

    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    if (n < 2) {
      throw new Error("Minimum input length is 2");
    }
    
    if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }

    const result = new data.constructor(data);

    let start = 0;
    let end = n;

    const maxIter = Math.floor(n / 2);
    let iter = maxIter;

    while (iter > 0) {
      const chunk = result.slice(start, end);

      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }
      
      const diffusedChunk =
        this.diffusion.diffuse(chunk);

      result.set(diffusedChunk, start);

      start++;
      end--;
      iter--;
    }

    return result;
  }
}

/* *** *** *** *** *** *** *** */
class RightwardMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {
    
    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

   if (n < 2) {
      throw new Error("Minimum input length is 2");
    }
    
if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }
    
    const result = new data.constructor(data);

    const maxIter = Math.floor(n / 2);

    let start = 0;
    let end = (n % 2 === 1) ? 3 : 2;

    let iter = maxIter;

    while (iter > 0) {
      const chunk = result.slice(start, end);

      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }

      const diffusedChunk =
        this.diffusion.diffuse(chunk);

      result.set(diffusedChunk, start);

      end += 2;
      iter--;
    }

    return result;
  }
}

/* *** *** *** *** *** *** *** */
class RightwardReversedMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {
    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    if (n < 2) {
      throw new Error("Minimum input length is 2");
    }
    
    if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }

    const result = new data.constructor(data);

    const maxIter = Math.floor(n / 2);

    let start = 0;
    let end = n;

    let iter = maxIter;

    while (iter > 0) {
      const chunk = result.slice(start, end);

      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }

      const diffusedChunk =
        this.diffusion.diffuse(chunk);

      result.set(diffusedChunk, start);

      end -= 2;
      iter--;
    }

    return result;
  }
}

/* *** *** *** *** *** *** *** */
class LeftwardMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {

    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    if (n < 2) {
      throw new Error("Minimum input length is 2");
    }
    
    if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }

    const result = new data.constructor(data);
    
    const maxIter = Math.floor(n / 2);
    const end = n; // always the end of the array

    // Start position: n-2 for even length, n-3 for odd length
    let start = n - (n % 2 === 1 ? 3 : 2);
    let iter = maxIter;

    while (iter > 0) {
      const chunk = result.slice(start, end);

      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }

      const diffusedChunk = this.diffusion.diffuse(chunk);
      result.set(diffusedChunk, start);

      start -= 2;
      iter--;
    }

    return result;
  }
}

/* *** *** *** *** *** *** *** */
class LeftwardReversedMode extends NewsBase {

  constructor(diffusionInstance, modulus = 256, pif = "s", palestineIndex = 0) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusion instance");
    }
    
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    super(modulus, pif, palestineIndex);
    this.diffusion = diffusionInstance;
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif;
  }
  
  setModulo(mod=256) {
    this.mod = mod;
    this.diffusion.setModulo(mod);
  }
  
  setPIF(pif="s") {
    this.pif = pif;
    this.diffusion.setPIF(pif);
  }
  
  setPalestineIndex(palestineIndex = 0){
    this.palestineIndex = palestineIndex;
    this.diffusion.setPalestineIndex(palestineIndex);
  }

  diffuse(data) {

    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    if (n < 2) {
      throw new Error("Minimum input length is 2");
    }
    
    if (n % 2 === 1) {
      if (Number.isInteger(this.palestineIndex) && ( this.palestineIndex < 0 || this.palestineIndex > 2)) {
        throw new Error("PalestineIndex must be 0, 1 or 2 for odd inputs (min length 3)");
      }
    }

    const result = new data.constructor(data);
    
    const maxIter = Math.floor(n / 2);

    let start = 0;
    const end = n; // always the full length
    let iter = maxIter;

    while (iter > 0) {
      const chunk = result.slice(start, end);

      if (chunk.length % 2 === 1){
        if ((Number.isInteger(this.palestineIndex)) && (this.palestineIndex >= chunk.length || this.palestineIndex < 0)) {
          throw new Error("PalestineIndex exceeds chunk size");
        }
      }

      const diffusedChunk = this.diffusion.diffuse(chunk);
      result.set(diffusedChunk, start);

      start += 2;
      iter--;
    }

    return result;
  }
}

export const DiffusionModes = { OutwardMode, InwardMode, RightwardMode, RightwardReversedMode, LeftwardMode, LeftwardReversedMode };