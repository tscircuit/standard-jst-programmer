export type XY = [number, number]
const local = { schSheetName: "Conversion", schSectionName: "LocalRails" }
const pd = { schSheetName: "Conversion", schSectionName: "SourceRail" }
export const at = ([pcbX,pcbY]:XY,[schX,schY]:XY) => ({
  pcbX,pcbY,schX,schY,...(pcbX > 43 ? pd : local)
})
