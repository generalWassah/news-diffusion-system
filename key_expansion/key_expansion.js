import { Diffusion } from "../diffusion/diffusion.js";

class KeyExpansion {
  constructor(diffusionInstance) {
    if (!diffusionInstance || typeof diffusionInstance.diffuse !== "function") {
      throw new Error("Invalid diffusionInstance: must have an apply method");
    }
    this.diffusion = diffusionInstance;
  }
  
  expandKey(seed, targetLength) {
    // ----- Input validation -----
    if (!(seed instanceof Uint8Array)) {
      throw new TypeError("Seed must be a Uint8Array");
    }
    if (!Number.isInteger(targetLength) || targetLength <= 0) {
      throw new RangeError("targetLength must be a positive integer");
    }
    if (seed.length === 0) {
      throw new Error("Seed must not be empty");
    }

    // ----- Step 1: initial diffusion -----
    let expanded = this.diffusion.getOrbitAt(seed, 1);
    expanded = expanded;
    let expandedLength = expanded.length;
    // ----- Step 2: grow until we reach at least targetLength -----
    while (!(expanded.length > targetLength)) {
      // Concatenate expanded + diffusion(expanded)
      const diffused = this.diffusion.getOrbitAt(expanded, 1);
      const combined = new Uint8Array(expanded.length + diffused.length);
      combined.set(expanded);
      combined.set(diffused, expanded.length);
      
      // Diffuse the whole concatenated array
      expanded = this.diffusion.getOrbitAt(combined, 1);
      expandedLength = expanded.length;
    }

    // ----- Step 3: final truncation and diffusion -----
    const slice = expanded.slice(0, targetLength);
    return this.diffusion.getOrbitAt(slice, 1);
  }
}

export { KeyExpansion };