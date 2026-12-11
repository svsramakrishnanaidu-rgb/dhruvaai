import { waterRequirement } from '../src/lib/calculators.ts'

// Illustrative inputs for the project's depth-to-volume arithmetic.
const cropCoefficient = 1
const referenceDepthMmPerDay = 4
const days = 5
const result = waterRequirement(cropCoefficient, referenceDepthMmPerDay, days)

console.log(`${result.mm} mm over one acre = ${result.litresPerAcre} litres`)
