// Type definitions for isosurface@1.0.0
// URL: https://github.com/mikolalysenko/isosurface
// Project:  isosurface types
// Definitions by: Spencer Bliven

/// simple 3-tuple
export type Vector3 = [number, number, number];

/**
 * Function over 3D points
 */
export interface Potential {
    (x: number, y: number, z: number): number;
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
    (dims: Vector3, potential: Potential, bounds?:[Vector3, Vector3]): Mesh;
}
export let surfaceNets: IsosurfaceBuilder;
export let marchingCubes: IsosurfaceBuilder;
export let marchingTetrahedra: IsosurfaceBuilder;