import { NewsBase } from "../newsbase.js";

/* *** *** *** *** *** *** *** */
class InverseNorthDiffusion extends NewsBase {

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
    const oddCheck = n % 2;
   
    if (n === 0) return new data.constructor([]);
     
    if(oddCheck===1){
      if (
        (Number.isInteger(this.palestineIndex)) &&
        (this.palestineIndex < 0 ||
        this.palestineIndex >= n)
      ) {
        throw new RangeError(`The provided palestineIndex is out of range. valid range is between ${0} - ${n-1}`);
      }else if (!Number.isInteger(this.palestineIndex)){
        throw new Error(`Invalid palestineIndex: The InverseNorthDiffusion class expects a valid palestineIndex in the range ${0} - ${n-1}`);
      }
    }
    // ---- Step 1: Alternating sum excluding Palestine index ----
    let sumEven = 0;
    let sumOdd = 0;
    
    let sign = 1;
    if(oddCheck===1){
       if (this.palestineIndex % 2 === 0){
         sign = -1;
       }else{
         sign = 1;
       }
    }
    
    if(oddCheck===1){
      // recover missing value
      for (let i = 0; i < n; i++) {
        if (i === this.palestineIndex){
          continue;
        }
      
      const val = data[i];

      if (i % 2 === 0) {
        sumEven = this._mod(sumEven + sign * val);
      } else {
        sumOdd = this._mod(sumOdd - sign * val);
      }
        
      } // for
      
    } else { // Even check
      // recover Palestine sum
      for (let i = 0; i < n; i++) {
      const val = data[i];
      if (i % 2 === 0) {
        sumEven = this._mod(sumEven + sign * val);
      } else {
        sumOdd = this._mod(sumOdd - sign * val);
      }
    } // for
    } // Even
      
    let _PalestineSum = this._mod(sumEven + sumOdd);
    
    // ---- Step 2: Substitute Palestine position ----
    const working = data.slice();
    
    if(oddCheck===1){
      working[this.palestineIndex] = _PalestineSum;
    }
    // ---- Step 3: North inverse recurrence with different seed ----
    let a1 = 0;
    let x1 = 0;
    
    // get original Palestine sum
    if (oddCheck===1){
      if(this.pif === 's'){
        x1 = data[this.palestineIndex];
      }else if(this.pif === 'x'){
       x1 = data[this.palestineIndex] ^ _PalestineSum; 
      }else if(this.pif === 'm'){
        x1 = this._mod(data[this.palestineIndex] - _PalestineSum);
      }
    } else if(oddCheck === 0){
       x1 = _PalestineSum;
    }
    
    const output = new data.constructor(n);

    for (let j = 0; j < n; j++) {
      const x2 = working[j];
      const a2 = this._mod(-x2 + x1 - a1); // NORTH Inverse formula

      output[j] = a2;

      a1 = a2;
      x1 = x2;
    }

    return output;
  }
}

/* *** *** *** *** *** *** *** */
class InverseEastDiffusion extends NewsBase {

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
    const oddCheck = n%2;
    if (n === 0) return new data.constructor([]);
     
    if(oddCheck===1){
      if (
        (Number.isInteger(this.palestineIndex)) &&
        (this.palestineIndex < 0 ||
        this.palestineIndex >= n
      )) {
        throw new RangeError(`The provided palestineIndex is out of range. valid range is between ${0} - ${n-1}`);
      }else if (!Number.isInteger(this.palestineIndex)){
        throw new Error(`Invalid palestineIndex: The InverseEastDiffusion class expects a valid palestineIndex in the range ${0} - ${n-1}`);
      }
    }

    // ---- Step 1: Alternating sum excluding Palestine index ----
    let sumEven = 0;
    let sumOdd = 0;

    let sign = 1;
    if(oddCheck===1){
       if (this.palestineIndex % 2 === 0){
         sign = -1;
       }
    }
    
    if(oddCheck===1){

    for (let i = 0; i < n; i++) {
      
        if (i === this.palestineIndex) continue;

      const val = data[i];

      if (i % 2 === 0) {
        sumEven = this._mod(sumEven + sign * val);
      } else {
        sumOdd = this._mod(sumOdd - sign * val);
      }
    }
    } else {
      for (let i = 0; i < n; i++) {

      const val = data[i];

      if (i % 2 === 0) {
        sumEven = this._mod(sumEven + sign * val);
      } else {
        sumOdd = this._mod(sumOdd - sign * val);
      }
    }
    }
    
    const _PalestineSum = this._mod(sumEven + sumOdd);

    // ---- Step 2: Substitute Palestine position ----
    const working = data.slice();
    if(oddCheck===1){
      working[this.palestineIndex] = _PalestineSum;
    }

    // ---- Step 3: East inverse recurrence ----
    let a1 = 0;
    let x1 = 0;
    
    if(oddCheck===1){
       if(this.pif === 's'){
        x1 = data[this.palestineIndex];
      }else if(this.pif === 'x'){
       x1 = data[this.palestineIndex] ^ _PalestineSum; 
      }else if(this.pif === 'm'){
        x1 = this._mod(data[this.palestineIndex] - _PalestineSum);
      }
    }else {
       x1 = _PalestineSum;
    }
    
    const output = new data.constructor(n);

    for (let j = 0; j < n; j++) {
      const x2 = working[j];
      
      const a2 = this._mod(x2 - x1 - a1); // EAST Inverse formula

      output[j] = a2;

      a1 = a2;
      x1 = x2;
    }

    return output;
  }
}

/* *** *** *** *** *** *** *** */
class InverseWestDiffusion extends NewsBase {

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
    const oddCheck = n % 2;
    if (n === 0) return new data.constructor([]);
     
    if(oddCheck===1){
      if (
         (Number.isInteger(this.palestineIndex)) &&
        (this.palestineIndex < 0 ||
        this.palestineIndex >= n
      )) {
        throw new RangeError(`The provided palestineIndex is out of range. valid range is between ${0} - ${n-1}`);
      }else if (!Number.isInteger(this.palestineIndex)){
        throw new Error(`Invalid palestineIndex: The InverseWestDiffusion class expects a valid palestineIndex in the range ${0} - ${n-1}`);
      }
    }

    // ---- Step 1: Negative sum excluding Palestine index for odd n ----
    let _PalestineSum = 0;

    if(oddCheck===1){
    for (let i = 0; i < n; i++) {
      
        if (i === this.palestineIndex) continue;
      
      _PalestineSum = this._mod(_PalestineSum - data[i]);
    }
    } else{
      for (let i = 0; i < n; i++) {
        _PalestineSum = this._mod(_PalestineSum - data[i]);
      }
    }
    // ---- Step 2: Substitute Palestine position ----
    const working = data.slice();
    if(oddCheck===1){
      working[this.palestineIndex] = _PalestineSum;
    }

    // ---- Step 3: West-odd recurrence (inverse form) ----
    let a1 = 0;
    let x1 = 0;
    
    if(oddCheck===1){
       if(this.pif === 's'){
        x1 = data[this.palestineIndex];
      }else if(this.pif === 'x'){
       x1 = data[this.palestineIndex] ^ _PalestineSum; 
      }else if(this.pif === 'm'){
        x1 = this._mod(data[this.palestineIndex] - _PalestineSum);
      }
    }else {
       x1 = _PalestineSum;
    }

    const output = new data.constructor(n);

    for (let j = 0; j < n; j++) {
      const a2 = working[j];              
      const x2 = this._mod(a2 + x1 + a1);    // WEST Inverse formula

      output[j] = x2;

      a1 = a2;
      x1 = x2;
    }

    return output;
  }
}

/* *** *** *** *** *** *** *** */
class InverseSouthDiffusion extends NewsBase {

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
    const oddCheck = n % 2;
    if (n === 0) return new data.constructor([]);
     
    if(oddCheck===1){
      if (
        (Number.isInteger(this.palestineIndex)) &&
        (this.palestineIndex < 0 ||
        this.palestineIndex >= n
      )) {
        throw new RangeError(`The provided palestineIndex is out of range. valid range is between ${0} - ${n-1}`);
      }else if (!Number.isInteger(this.palestineIndex)){
        throw new Error(`Invalid palestineIndex: The InverseSouthDiffusion class expects a valid palestineIndex in the range: ${0} - ${n-1}`);
      }
    }

    // ---- Step 1: positive sum excluding Palestine index for odd n ----
    let _PalestineSum = 0;
if(oddCheck===1){
    for (let i = 0; i < n; i++) {
      
        if (i === this.palestineIndex) continue;
      
      _PalestineSum = this._mod(_PalestineSum - data[i]);
    }
} else {
  for (let i = 0; i < n; i++) {
      
      _PalestineSum = this._mod(_PalestineSum + data[i]);
}
}
    // ---- Step 2: Substitute Palestine position ----
    const working = data.slice();
    if(oddCheck===1){
      working[this.palestineIndex] = _PalestineSum;
    }

    // ---- Step 3: South-Inverse recurrence ----
    let a1 = 0;
    let x1 = 0;
    
    if(oddCheck===1){
       if(this.pif === 's'){
        x1 = data[this.palestineIndex];
      }else if(this.pif === 'x'){
       x1 = data[this.palestineIndex] ^ _PalestineSum; 
      }else if(this.pif === 'm'){
        x1 = this._mod(data[this.palestineIndex] - _PalestineSum);
      }
    }else {
       x1 = _PalestineSum;
    }

    const output = new data.constructor(n);

    for (let j = 0; j < n; j++) {
      const a2 = working[j];
      const x2 = this._mod(-a2 + x1 - a1); // SOUTH Inverse formula

      output[j] = x2;

      a1 = a2;
      x1 = x2;
    }

    return output;
  }
}

// Inverse XOR Diffusion
class InverseXorDiffusion extends NewsBase {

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
    const oddCheck = n % 2;
   
    if (n === 0) return new data.constructor([]);
     
    if(oddCheck===1){
      if (
        (Number.isInteger(this.palestineIndex)) &&
        (this.palestineIndex < 0 ||
        this.palestineIndex >= n
      )) {
        throw new RangeError(`The provided palestineIndex is out of range. valid range is between ${0} - ${n-1}`);
      }else if (!Number.isInteger(this.palestineIndex)){
        throw new Error(`Invalid palestineIndex: The InverseXorDiffusion class expects a valid palestineIndex in the range ${0} - ${n-1}`);
      }
    }
    // ---- Step 1: Alternating sum excluding Palestine index ----
    let xsum = 0;
    
    if(oddCheck===1){
      // recover missing value
      
        for (let i = 0; i < n; i++) {
        if (i === this.palestineIndex){
          continue;
        }
      const val = data[i];
        xsum = xsum ^ val;
      } // for
      
    } else { // Even check
      // recover Palestine sum
      
        for (let i = 0; i < n; i++) {
      const val = data[i];
        xsum = xsum ^ val;
    } // for
      
    }
      
    let _PalestineSum = xsum;
    
    // ---- Step 2: Substitute Palestine position ----
    const working = data.slice();
    
    if(oddCheck===1){
      working[this.palestineIndex] = _PalestineSum;
    }
    // ---- Step 3: North inverse recurrence with different seed ----
    let a1 = 0;
    let x1 = 0;
    
    // get original Palestine sum
    if (oddCheck===1){
       if(this.pif === 's'){
        x1 = data[this.palestineIndex];
      }else if(this.pif === 'x'){
       x1 = data[this.palestineIndex] ^ _PalestineSum; 
      }else if(this.pif === 'm'){
        x1 = this._mod(data[this.palestineIndex] - _PalestineSum);
      }
    } else if(oddCheck === 0){
       x1 = _PalestineSum;
    }
    
    const output = new data.constructor(n);

  for (let j = 0; j < n; j++) {
      const x2 = working[j];
      const a2 = x2 ^ x1 ^ a1; // XOR Inverse formula

      output[j] = a2;

      a1 = a2;
      x1 = x2;
    }
    
    return output;
  }
}

export const InverseDiffusion = {InverseNorthDiffusion, InverseEastDiffusion, InverseWestDiffusion, InverseSouthDiffusion, InverseXorDiffusion};