// Type definitions for isosurface@1.0.0
// URL: https://github.com/mikolalysenko/isosurface
// Project:  isosurface types
// Definitions by: Spencer Bliven

declare module "isosurface" {
/// simple 3-tuple
export type Vector3 = [number, number, number];

/**
 * Function over 3D points
 */
export interface Potential {
    (_x: number, _y: number, _z: number): number;
}
/**
 * Isosurface mesh
 */
export interface Mesh {
    /// Mesh vertices (x, y, z)
    positions: Vector3[],
    /// List of triangles. Each contains 3 indices into the positions array.
    cells: Vector3[]
}

export interface IsosurfaceBuilder {
    (_dims: Vector3, _potential: Potential, _bounds?:[Vector3, Vector3]): Mesh;
}
export let surfaceNets: IsosurfaceBuilder;
export let marchingCubes: IsosurfaceBuilder;
export let marchingTetrahedra: IsosurfaceBuilder;
}