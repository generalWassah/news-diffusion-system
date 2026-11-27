# NEWS Diffusion System

A JavaScript library for reversible modular diffusion based on the NEWS
directional transformations: **North, East, West, and South**. The
package also provides an independent XOR-based diffusion system, six
diffusion modes, Multi-Modular Diffusion, and a one-directional
key-expansion utility.

The transformations are derived from structured integer relationships
associated with Homogeneous Linear Diophantine Equations (HLDEs). The
implementation provides compact recurrence-based operations alongside
their matrix interpretation.

> **Important:** This package provides mathematical transformation and
> diffusion mechanisms. Its reversible transformations do not, by
> themselves, establish that the package is a secure, production-ready
> encryption scheme. Do not use it to protect sensitive information
> without an independent cryptographic security assessment.

## Contents

-   [Features](#features)
-   [Installation](#installation)
-   [Package exports](#package-exports)
-   [Core concepts](#core-concepts)
-   [NEWS modular diffusion](#news-modular-diffusion)
-   [XOR-based diffusion](#xor-based-diffusion)
-   [Inverse transformations](#inverse-transformations)
-   [Diffusion modes](#diffusion-modes)
-   [Odd-dimensional correction](#odd-dimensional-correction)
-   [Multi-Modular Diffusion](#multi-modular-diffusion)
-   [Key expansion](#key-expansion)
-   [Testing](#testing)
-   [Mathematical foundation](#mathematical-foundation)
-   [Project structure](#project-structure)
-   [Licensing](#licensing)

## Features

-   Four directional modular transformations: North, East, West, and
    South.
-   An independent XOR-based diffusion transformation and its inverse.
-   Forward and inverse implementations.
-   Configurable modular arithmetic.
-   Odd-dimensional correction using a reconstruction vector and a
    selected substitution index.
-   Three correction operations: substitution, XOR, and modular
    addition.
-   Six diffusion modes applying a selected transformation over
    progressively changing blocks.
-   Multi-Modular Diffusion across different component bit sizes while
    preserving total block length.
-   One-directional key expansion using a supplied diffusion instance.
-   JavaScript ES module interface with a central package entry point.

## Installation

After the package has been published to npm, install it with:

``` bash
npm install news-diffusion-system
```

The package uses JavaScript ES modules.

## Package exports

The public entry point is `index.js`. Import the package functionality
from its root:

``` js
import {
  Diffusion,
  InverseDiffusion,
  DiffusionModes,
  KeyExpansion,
  CascadedDiffusion
} from "news-diffusion-system";
```

  Export                Purpose
  --------------------- ----------------------------------------------
  `Diffusion`           Forward NEWS modular and XOR transformations
  `InverseDiffusion`    Corresponding inverse transformations
  `DiffusionModes`      Six block-progression diffusion modes
  `KeyExpansion`        One-directional key-expansion utility
  `CascadedDiffusion`   Multi-Modular Diffusion

`NewsBase` provides shared internal functionality and is not exposed as
a named package export.

## Core concepts

### Modular transformation

For an input vector (A), a NEWS transformation produces an output vector
(Z):

\[ Z = MA `\pmod `{=tex}m, \]

where (M) represents the selected directional transformation and (m) is
the modulus.

The implementation calculates the transformation through compact
recurrence relations. The corresponding matrix can be reconstructed by
expanding the recurrence and collecting the coefficients of the input
components.

### Matrix and recurrence equivalence

Consider a four-component input:

\[ A=(A_1,A_2,A_3,A_4)\^`\mathsf{T}`{=tex}. \]

For North, begin with

\[ z_0=A_1+A_2+A_3+A_4 \]

and use

\[ z_k=-A_k+z\_{k-1}-A\_{k-1}. \]

Expansion gives

\[
```{=tex}
\begin{aligned}
z_1 &= A_2+A_3+A_4,\\
z_2 &= -A_1+A_3+A_4,\\
z_3 &= -A_1-A_2+A_4,\\
z_4 &= -A_1-A_2-A_3.
\end{aligned}
```
\]

Collecting the coefficients gives the equivalent matrix:

\[ N_4=
```{=tex}
\begin{pmatrix}
0&1&1&1\\
-1&0&1&1\\
-1&-1&0&1\\
-1&-1&-1&0
\end{pmatrix}
```
. \]

Thus, the recurrence and matrix multiplication describe the same
transformation. The recurrence implementation does not need to construct
and multiply the full matrix for each operation.

## NEWS modular diffusion

The `Diffusion` export provides four directional modular
transformations:

-   `NorthDiffusion`
-   `EastDiffusion`
-   `WestDiffusion`
-   `SouthDiffusion`

Each accepts a configurable modulus.

### Constructor

The NEWS modular diffusion constructors use these defaults:

``` js
constructor(modulus = 256, pif = "s", palestineIndex = 0)
```

  ------------------------------------------------------------------------
  Parameter                                  Default Description
  --------------------- ---------------------------- ---------------------
- `modulus`                                    `256` Modulus used by the transformation

- `pif`                                        `"s"` Odd-dimensional correction operation

- `palestineIndex`                               `0` Selected position for                                     odd-dimensional correction

The `pif` parameter accepts:

Value   Operation
------- ------------------
- `"s"`   Substitution
- `"x"`   XOR
- `"m"`   Modular addition

The implementation normalizes `pif` to lowercase.

### Example

``` js
import { Diffusion } from "news-diffusion-system";

const north = new Diffusion.NorthDiffusion();
const input = new Uint8Array([10, 20, 30, 40]);

const output = north.diffuse(input);
console.log(output);
```

To use a different modulus or correction configuration:

``` js
const north = new Diffusion.NorthDiffusion(29);
const correctedNorth = new Diffusion.NorthDiffusion(256, "s", 0);
```

### Directional matrix structure

The North and East matrices are negatives of one another:

\[ E=-N. \]

Their entries are:

\[ N\_{ij}=
```{=tex}
\begin{cases}
1,&i<j,\\
0,&i=j,\\
-1,&i>j,
\end{cases}
\qquad
```
E\_{ij}=
```{=tex}
\begin{cases}
-1,&i<j,\\
0,&i=j,\\
1,&i>j.
\end{cases}
```
\]

For even dimensions, the directional inverse relationships are:

\[ N^{-1}=S,`\qquad `{=tex}S^{-1}=N, \]

\[ E^{-1}=W,`\qquad `{=tex}W^{-1}=E. \]

The corresponding unmodified odd-dimensional skew-symmetric matrices are
singular. The package addresses odd dimensions through the correction
mechanism described below.

## Odd-dimensional correction

An unmodified odd-dimensional skew-symmetric matrix is singular.
Consequently, its transformation does not provide a unique inverse for
every input.

The package addresses this by using a reconstruction vector and a
selected-index correction. The correction is applied at the selected
position in the output.

The three supported correction operations are:

- **Substitution (`"s"`):** substitute the selected output component
    with the reconstruction value.
-   **XOR (`"x"`):** XOR the selected output component with the
    reconstruction value.
-   **Modular addition (`"m"`):** add the reconstruction value to the
    selected output component modulo the configured modulus.

The inverse implementation uses the selected position and matching
correction operation to recover the reconstruction value and restore the
information needed for inverse reconstruction.

For individual diffusion transformations, the selected index must be
valid for the input length. Diffusion modes use the more restrictive
index range `0` to `2` because their block progression can reach a
three-component odd block.

## XOR-based diffusion

XOR diffusion is an independent transformation system, not merely a
setting within the four NEWS modular transformations.

The forward class is `Diffusion.XorDiffusion`; its corresponding inverse
is `InverseDiffusion.InverseXorDiffusion`.

``` js
import {
  Diffusion,
  InverseDiffusion
} from "news-diffusion-system";

const xor = new Diffusion.XorDiffusion();
const inverseXor = new InverseDiffusion.InverseXorDiffusion();

const input = new Uint8Array([12, 25, 38, 51]);

const transformed = xor.diffuse(input);
const recovered = inverseXor.diffuse(transformed);

console.log(transformed);
console.log(recovered);
```

The inverse operation is intended to recover the original input when
used with the matching configuration.

## Inverse transformations

The `InverseDiffusion` export provides the inverse classes corresponding
to the forward transformations:

  ------------------------------------------------------------------------------
  Forward class                       Inverse class
  ----------------------------------- ------------------------------------------
  `Diffusion.NorthDiffusion`          `InverseDiffusion.InverseNorthDiffusion`

  `Diffusion.EastDiffusion`           `InverseDiffusion.InverseEastDiffusion`

  `Diffusion.WestDiffusion`           `InverseDiffusion.InverseWestDiffusion`

  `Diffusion.SouthDiffusion`          `InverseDiffusion.InverseSouthDiffusion`

  `Diffusion.XorDiffusion`            `InverseDiffusion.InverseXorDiffusion`
  ------------------------------------------------------------------------------

The inverse classes expose `diffuse(data)` for the inverse operation.

### Example: forward and inverse North diffusion

``` js
import {
  Diffusion,
  InverseDiffusion
} from "news-diffusion-system";

const modulus = 256;
const pif = "s";
const substitutionIndex = 0;

const north = new Diffusion.NorthDiffusion(
  modulus,
  pif,
  substitutionIndex
);

const inverseNorth = new InverseDiffusion.InverseNorthDiffusion(
  modulus,
  pif,
  substitutionIndex
);

const original = new Uint8Array([10, 20, 30, 40, 50]);
const transformed = north.diffuse(original);
const recovered = inverseNorth.diffuse(transformed);

console.log(transformed);
console.log(recovered);
```

Use matching modulus, correction operation, and substitution index for
the corresponding forward and inverse instances.

## Diffusion modes

The `DiffusionModes` export provides six modes. Each mode receives an
existing diffusion instance and applies it to blocks of the input
according to a defined progression.

  -----------------------------------------------------------------------
  Mode                                Block progression
  ----------------------------------- -----------------------------------
  `OutwardMode`                       Expanding blocks from the centre
                                      towards the outer elements

  `InwardMode`                        Shrinking blocks, beginning with
                                      the entire input

  `RightwardMode`                     Expanding blocks from left to right

  `RightwardReversedMode`             Shrinking blocks from right to
                                      left, beginning with the entire
                                      input

  `LeftwardMode`                      Expanding blocks from right to left

  `LeftwardReversedMode`              Shrinking blocks from left to right, beginning with the entire input

### Constructor

``` js
constructor(diffusionInstance, modulus = 256, palestineIndex = 0)
```

The `diffusionInstance` is an instance of a forward diffusion class. A
mode applies that supplied transformation to successive blocks; it does
not define a new directional recurrence.

### Example

``` js
import {
  Diffusion,
  DiffusionModes
} from "news-diffusion-system";

const north = new Diffusion.NorthDiffusion();
const outward = new DiffusionModes.OutwardMode(north);

const input = new Uint8Array([10, 20, 30, 40, 50, 60]);
const output = outward.diffuse(input);

console.log(output);
```

For odd-sized blocks, the modes restrict the selected substitution index
to `0`, `1`, or `2`. This accommodates the smallest odd block
encountered during mode progression, which has three components.

The modes provide `setModulo()` and `setPalestineIndex()` configuration
methods. These update the mode and its underlying diffusion instance.

## Multi-Modular Diffusion

`CascadedDiffusion` provides Multi-Modular Diffusion. It processes a
fixed-length byte block through successive modular diffusion stages
using different component bit sizes.

At each stage:

1.  The byte block is re-expressed as components of the stage's selected
    bit size.
2.  The supplied diffusion instance is configured with the corresponding
    modulus.
3.  The transformation is applied to the components.
4.  The result is recombined into the same fixed-length byte
    representation.
5.  That byte representation becomes the input to the next stage.

The total block length remains unchanged between stages. The byte
representation is the common intermediate representation; the component
interpretation changes from stage to stage.

### Constructor

``` js
constructor(
  diffInstance,
  direc = "fwd",
  modulus = 256,
  pif = "s",
  palestineIndex = 0
)
```

  Parameter          Description
  ------------------ ---------------------------------------
  `diffInstance`     Diffusion instance used by the stages
  `direc`            Stage direction: `"fwd"` or `"rev"`
  `modulus`          Initial modulus configuration
  `pif`              Odd-dimensional correction operation
  `palestineIndex`   Selected substitution index

The stage component bit sizes are selected from the valid factors of the
total input bit length in the implemented range from 3 through 32.
Therefore, the resulting component count can be even or odd.

### Example: 120-bit input

A 120-bit block contains 15 bytes. A stage using 20-bit components
represents the block as six components:

\[ 120/20=6. \]

The stage applies a six-component modular transformation with modulus:

\[ 2\^{20}. \]

A subsequent stage using 10-bit components represents the same 120-bit
block as twelve components:

\[ 120/10=12, \]

with modulus:

\[ 2\^{10}. \]

The component count is the number of components in the stage; it is not
the component bit size.

### Example

``` js
import {
  Diffusion,
  CascadedDiffusion
} from "news-diffusion-system";

const north = new Diffusion.NorthDiffusion();

const cascade = new CascadedDiffusion(
  north,
  "fwd",
  256,
  "s",
  0
);

const input = new Uint8Array(15);
input[14] = 1;

const output = cascade.diffuse(input);
console.log(output);
```

The example uses a 15-byte input, equivalent to 120 bits. The cascade
determines the valid component bit sizes from the input length.

For an inverse cascade, use the reverse stage direction (`"rev"`)
together with the corresponding inverse diffusion instance and matching
configuration. The inverse stages must be applied in the reverse order
of the forward stages.

## Key expansion

`KeyExpansion` is a separate utility for one-directional key expansion.
It uses a supplied diffusion instance to iteratively expand a seed into
a requested-length byte sequence.

The key-expansion process is not intended to be reversible. The
implementation expands intermediate data beyond the requested length,
truncates it, and applies a final diffusion operation. This truncation
discards information from the longer intermediate state.

### Example

```js
import {
  Diffusion,
  KeyExpansion
} from "news-diffusion-system";

const diffusion = new Diffusion.NorthDiffusion();
const keyExpansion = new KeyExpansion(diffusion);

const seed = new Uint8Array([12, 34, 56, 78]);
const key = keyExpansion.expandKey(seed, 32);

console.log(key);
console.log(key.length); // 32
```

`expandKey(seed, targetLength)` requires a nonempty `Uint8Array` seed
and a positive integer target length. It returns a `Uint8Array` of the
requested length.

The supplied diffusion instance must provide the orbit functionality
used by the key-expansion implementation.

## Testing

Run the package test suite with:

``` bash
npm test
```

The test directory separates modular diffusion tests from XOR diffusion
tests:

``` text
test/
├── testM/
│   ├── testD.js
│   ├── testDM.js
│   ├── testKeyExpansion.js
│   ├── testMMD.js
│   └── testMMDM.js
└── testXor/
    ├── testXorD.js
    ├── testXorDM.js
    ├── testXorKeyExpansion.js
    ├── testXorMGD.js
    └── testXorMGDM.js
```

The test files cover the modular and XOR transformation families, their
modes, key expansion, and multi-modular diffusion paths represented by
those files.

## Mathematical foundation

The NEWS transformations are based on structured integer relationships
arising from Homogeneous Linear Diophantine Equations (HLDEs).

The underlying mathematical development includes:

-   Pairwise greatest-common-divisor relationships among the
    coefficients of a linear Diophantine equation.
-   A complete pairwise Bézout identity expressing the global greatest
    common divisor through pairwise greatest common divisors.
-   A Binary Pairwise Bézout Construction (BPBC) for constructing the
    associated pairwise Bézout coefficients.
-   Pairwise parameterized solutions to the Diophantine equation.
-   Structured integer matrices associated with the homogeneous case.

For even dimensions, the NEWS matrices have determinant (+1),
making them unimodular integer matrices. Their inverses therefore have
integer entries. This gives invertibility modulo any modulus greater
than one.

The compact recurrence representation provides an alternative
computational form of the same structured transformations. Expanding the
recurrence recovers the corresponding matrix coefficients.

Multi-Modular Diffusion applies modular transformations at different
component granularities while preserving the overall block length.

## Project structure

``` text
news-diffusion-system/
├── LICENSE
├── LICENSE-COMMERCIAL
├── cascaded_diffusion/
│   └── cascaded_diffusion.js
├── diffusion/
│   └── diffusion.js
├── diffusion_modes/
│   └── diffusion_modes.js
├── index.js
├── inverse/
│   └── inverse_diffusion.js
├── key_expansion/
│   └── key_expansion.js
├── newsbase.js
├── package.json
└── test/
    ├── testM/
    │   ├── testD.js
    │   ├── testDM.js
    │   ├── testKeyExpansion.js
    │   ├── testMMD.js
    │   └── testMMDM.js
    └── testXor/
        ├── testXorD.js
        ├── testXorDM.js
        ├── testXorKeyExpansion.js
        ├── testXorMGD.js
        └── testXorMGDM.js
```

## Licensing

The package is distributed under a dual licensing arrangement. Consult
the included `LICENSE` and `LICENSE-COMMERCIAL` files for the complete
terms.

### Research and educational use

The `LICENSE` file grants permissions for academic research, educational
activities, experimentation, source-code inspection, and other uses
specified in that license, subject to its conditions.

Commercial use is excluded from this license.

### Commercial use

Commercial applications and other commercial uses require a separate
commercial license from the author. The applicable permissions, fees,
and conditions are governed by the commercial licensing arrangement.

The research and educational license does not grant commercial usage
rights.

For commercial licensing inquiries, contact:

**Abdullahi Isah**\
isahabdullahi50@gmail.com

------------------------------------------------------------------------

**Author:** Abdullahi Isah\
**Package:** `news-diffusion-system`
