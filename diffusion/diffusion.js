import { NewsBase } from "../newsbase.js";
import { InverseDiffusion } from "../inverse/inverse_diffusion.js";

class NorthDiffusion extends NewsBase {

  constructor(modulus = 256, pif = 's', palestineIndex = 0) {
    super(modulus, pif, palestineIndex);
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif.toLowerCase(); // Palestine index fix. s = substitution, x = XOR, m = modular addition
  }

  diffuse(data) {
    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    let _PalestineSum = 0;
    
      for (let i = 0; i < n; i++) {
        _PalestineSum = this._mod(_PalestineSum + data[i]);
      }

    let a1 = 0;
    let x1 = _PalestineSum;

    const output = new data.constructor(n);
  
    for (let j = 0; j < n; j++) {
      const a2 = data[j];
      const x2 = this._mod(-a2 + x1 - a1); // NORTH formula

      output[j] = x2;

      a1 = a2;
      x1 = x2;
    }

    if (
      n % 2 === 1 &&
      Number.isInteger(this.palestineIndex) &&
      this.palestineIndex >= 0 &&
      this.palestineIndex < n
    ) {
      if(this.pif === 's'){
        output[this.palestineIndex] = _PalestineSum;
      }else if(this.pif === 'x'){
      output[this.palestineIndex] = output[this.palestineIndex] ^ _PalestineSum;
      }else if(this.pif === 'm'){
        output[this.palestineIndex] = this._mod(output[this.palestineIndex] + _PalestineSum);
      } 
      
      }

    return output;
  }
}

/* *** *** *** *** *** *** *** */
class EastDiffusion extends NewsBase {

  constructor(modulus = 256, pif = 's', palestineIndex = 0) {
    super(modulus, pif, palestineIndex);
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif.toLowerCase(); // Palestine index fix. s = substitution, x = XOR, m = modular addition
  }

diffuse(data) {

    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

        // Step 1: compute negative total sum
        let _PalestineSum = 0;
        for (let i = 0; i < n; i++) {
            _PalestineSum = this._mod(_PalestineSum - data[i]);
        }

        let a1 = 0;
        let x1 = _PalestineSum;

        const output = new data.constructor(n);

        for (let j = 0; j < n; j++) {
            const a2 = data[j];
            const x2 = this._mod(a2 + x1 + a1);// EAST formula

            output[j] = x2;

            a1 = a2;
            x1 = x2;
        }

        // Palestine substitution (odd length only)
        if (
      n % 2 === 1 &&
      Number.isInteger(this.palestineIndex) &&
      this.palestineIndex >= 0 &&
      this.palestineIndex < n
    ) {
      if(this.pif === 's'){
        output[this.palestineIndex] = _PalestineSum;
      }else if(this.pif === 'x'){
      output[this.palestineIndex] = output[this.palestineIndex] ^ _PalestineSum;
      }else if(this.pif === 'm'){
        output[this.palestineIndex] = this._mod(output[this.palestineIndex] + _PalestineSum);
      } 
      
    }

        return output;
    }
}

/* *** *** *** *** *** *** *** */
class WestDiffusion extends NewsBase {

  constructor(modulus = 256, pif = 's', palestineIndex = 0) {
    super(modulus, pif, palestineIndex);
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif.toLowerCase(); // Palestine index fix. s = substitution, x = XOR, m = modular addition
  }

  diffuse(data) {

  if (!ArrayBuffer.isView(data)) {
    throw new Error("Data must be a typed array");
  }

  const n = data.length;
  if (n === 0) return new data.constructor([]);

  let _PalestineSum = 0;
  for (let i = 0; i < n; i++) {
    if (i % 2 === 0) {
      _PalestineSum = this._mod(_PalestineSum + data[i]);
    } else {
      _PalestineSum = this._mod(_PalestineSum - data[i]);
    }
  }

  let a1 = 0;
  let x1 = _PalestineSum;

  const output = new data.constructor(n);

  for (let j = 0; j < n; j++) {
    const x2 = data[j];
    const a2 = this._mod(x2 - x1 - a1); // WEST formula

    output[j] = a2;

    a1 = a2;
    x1 = x2;
  }

  if (
    n % 2 === 1 &&
    Number.isInteger(this.palestineIndex) &&
    this.palestineIndex >= 0 &&
    this.palestineIndex < n
  ) {
    if(this.pif === 's'){
        output[this.palestineIndex] = _PalestineSum;
      }else if(this.pif === 'x'){
      output[this.palestineIndex] = output[this.palestineIndex] ^ _PalestineSum;
      }else if(this.pif === 'm'){
        output[this.palestineIndex] = this._mod(output[this.palestineIndex] + _PalestineSum);
      } 
      
  }

  return output;
}
  
}

/* *** *** *** *** *** *** *** */
class SouthDiffusion extends NewsBase {

  constructor(modulus = 256, pif = 's', palestineIndex = 0) {
    super(modulus, pif, palestineIndex);
    this.palestineIndex = palestineIndex;
    this.mod = modulus;
    this.pif = pif.toLowerCase(); // Palestine index fix. s = substitution, x = XOR, m = modular addition
  }

  diffuse(data) {

    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

        // Step 1: alternating sum
        let _PalestineSum = 0;
        for (let i = 0; i < n; i++) {
            if (i % 2 === 0) {
                _PalestineSum = this._mod(_PalestineSum + data[i]);
            } else {
                _PalestineSum = this._mod(_PalestineSum - data[i]);
            }
        }

        let a1 = 0;
        let x1 = _PalestineSum;

        const output = new data.constructor(n);

        for (let j = 0; j < n; j++) {
            const x2 = data[j];
          
            const a2 = this._mod(-x2 + x1 - a1);// SOUTH formula

            output[j] = a2;

            a1 = a2;
            x1 = x2;
        }

        // Palestin substitution (odd length only)
    if (
      n % 2 === 1 &&
      Number.isInteger(this.palestineIndex) &&
      this.palestineIndex >= 0 &&
      this.palestineIndex < n
    ) {
      if(this.pif === 's'){
        output[this.palestineIndex] = _PalestineSum;
      }else if(this.pif === 'x'){
      output[this.palestineIndex] = output[this.palestineIndex] ^ _PalestineSum;
      }else if(this.pif === 'm'){
        output[this.palestineIndex] = this._mod(output[this.palestineIndex] + _PalestineSum);
      } 
      
    }

        return output;
    }
}

// XOR Diffusion
class XorDiffusion extends NewsBase {

  constructor(modulus = 2, pif = 's', palestineIndex = 0) {
    super(modulus, pif, palestineIndex);
    this.palestineIndex = palestineIndex;
    this.pif = pif.toLowerCase(); // Palestine index fix. s = substitution, x = XOR, m = modular addition
  }

  diffuse(data) {
    if (!ArrayBuffer.isView(data)) {
      throw new Error("Data must be a typed array");
    }

    const n = data.length;
    if (n === 0) return new data.constructor([]);

    let _PalestineSum = 0;
    
      for (let i = 0; i < n; i++) {
      _PalestineSum = _PalestineSum ^ data[i];
      }

    let a1 = 0;
    let x1 = _PalestineSum;

    const output = new data.constructor(n);
  
    for (let j = 0; j < n; j++) {
      const a2 = data[j];
      const x2 = a2 ^ x1 ^ a1; // XOR formula

      output[j] = x2;

      a1 = a2;
      x1 = x2;
    }

    if (
      n % 2 === 1 &&
      Number.isInteger(this.palestineIndex) &&
      this.palestineIndex >= 0 &&
      this.palestineIndex < n
    ) {
      if(this.pif === 's'){
        output[this.palestineIndex] = _PalestineSum;
      }else if(this.pif === 'x'){
      output[this.palestineIndex] = output[this.palestineIndex] ^ _PalestineSum;
      }else if(this.pif === 'm'){
        output[this.palestineIndex] = this._mod(output[this.palestineIndex] + _PalestineSum);
      } 
    }

    return output;
  }
  
}

  export const Diffusion = { NorthDiffusion, EastDiffusion, WestDiffusion, SouthDiffusion, XorDiffusion
  };
