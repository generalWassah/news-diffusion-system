class NewsBase {

  constructor(modulus = 256, pif = "s", palestineIndex = 0) {
    if (!Number.isInteger(modulus) || modulus <= 1) {
      throw new Error("Invalid modulus");
    }

    this.mod = modulus;
    this.pif = pif;
    this.palestineIndex = palestineIndex;
  }
  
  setModulo(modulus=256){
    this.mod = modulus;
  }
  
  setPIF(pif = 's'){
    this.pif = pif;
  }
  
  setPalestineIndex(palestineIndex=0){
    this.palestineIndex = palestineIndex;
  }

  _mod(x) {
    return ((x % this.mod) + this.mod) % this.mod;
  }

  /**
   * Abstract diffusion method
   */
  diffuse(data) {
    throw new Error("diffuse() must be implemented by subclass");
  }

  /**
   * First orbit
   */
  getFirstOrbit(data) {
    return this.diffuse(data);
  }

  /**
   * Orbit at index (1-based)
   */
  getOrbitAt(data, orbitIndex) {
    if (!Number.isInteger(orbitIndex) || orbitIndex < 1) {
      throw new RangeError("Orbit index must be >= 1");
    }
    const n = data.length;

    let state = new data.constructor(data);

    for (let i = 1; i <= orbitIndex; i++) {
      state = this.diffuse(state);
    }

    return state;
  }

  /**
   * Orbits in range
   */
  getOrbitsInRange(data, range) {
    if (!Number.isInteger(range) || range < 1) {
      throw new RangeError("Range must be >= 1");
    }
    const n = data.length;

    let state = new data.constructor(data);
    const orbits = [];

    for (let i = 0; i < range; i++) {
      state = this.diffuse(state);
      orbits.push(state);
    }

    return orbits;
  }

  /**
   * All orbits until repetition
   */
  getAllOrbits(data) {
    const n = data.length;
    let state = new data.constructor(data);
    const orbits = [];
    const seen = new Set();

    while (true) {
      state = this.diffuse(state);
      const key = state.toString();

      if (seen.has(key)) break;

      seen.add(key);
      orbits.push(state);
    }

    return orbits;
  }
}

export { NewsBase };