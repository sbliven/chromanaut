import {marchingCubes, Mesh, Potential, Vector3} from 'isosurface';
import {norm, dot, planeLineIntersection, sub, tol} from './util';

export type AugmentedMesh = Mesh & {edges: [number, number][]};
/**
 * Represents a 3D grid of points
 */
export class Grid {
    /**
     * @param grid 3D array giving the (x,y,z) position of each grid point
     */
    constructor(protected grid: Vector3[][][]) {}
    
    /**
     * Takes the grid and cuts it with a plane.
     * This results in a polygonal mesh
     *
     * The plane is specified by a normal vector and a point. Points are then in the plane if
     *
     *    n*(x-x0) = 0
     *
     * @param norm Plane non-zero normal vector
     */
    intersectWithPlane(normal: Vector3, point: Vector3): AugmentedMesh {
        let d = norm(normal);
        // Check for all-zero normal.
        // Note that near-zero normals cause numerical instability.
        if( d == 0) {
            throw RangeError("Degenerate plane: zero-length normal");
        }
        // Signed distance to the plane
        let planeDist: Potential = (function(grid) {
            return function(x: number, y: number, z: number): number {
                let pos: Vector3 = grid[x][y][z];
                return dot(sub(pos, point), normal)/d;
            }
        })(this.grid);
        
        let dims: Vector3 = [this.grid.length, this.grid[0].length, this.grid[0][0].length];
        
        // Create mesh in terms of grid position
        let mesh = marchingCubes(dims, planeDist);
        

        
        // Apply interpolation to all points
        const newpos: Vector3[] = mesh.positions.map((p) => this._interpolate(normal, point, p));
        
        // Compute the set of mesh edges that actually cross the grid
                
        // Use JSON.stringify(x.sort) as the key for x
        const edges: Map<string, [number, number]> = new Map<string, [number, number]>();
        /**
         * Checks if a particular edge follows a grid line (as opposed to crossing
         * diagonally)
         */
        const isGridEdge = function(edge: [number, number]) {            
            // Requirement: At least one coordinate should be constant and integral
            const a = mesh.positions[edge[0]],
                  b = mesh.positions[edge[1]];
            for(let i=0;i<a.length; i++) {
                if(Math.abs(a[i] - b[i]) < tol && Math.abs(Math.floor(a[i]) - a[i]) < tol ) {
                    return true;
                }
            }
            return false;
        }

        for( let celli = 0; celli<mesh.cells.length; celli++ ) {
            const cell = mesh.cells[celli];
            if(cell.length % 3 != 0) {
                throw new Error("Malformed mesh. Expected cells to be triangles.")
            }
            for(let i = 0; i< cell.length; i++) {
                const edge: [number, number] = [cell[i], cell[(i+1)%cell.length]];
                edge.sort();
                const edgeStr = JSON.stringify(edge);

                if(!(edgeStr in edges) && isGridEdge(edge)) {
                    edges.set(edgeStr, edge);
                }
            }
        }
        
        return {
            positions: newpos,
            cells: mesh.cells,
            edges: Array.from(edges.values())
        };
    }

    /* Mesh points interpolate between grid indices. For non-linear grids
     * we need to re-do this interpolation to find the exact plane-line
     * intersection for that grid edge.
     * 
     * @param normal Plane normal
     * @param x0 A point on the plane
     * @param gridPt Index in grid near the plane. Should have two integer coordinates and
     *  one fractional coordinate (indicating the plane crosses between two grid points
     */
    _interpolate(normal: Vector3, x0: Vector3, gridPt: Vector3): Vector3 {
        // gridPt should lie on an edge, so at most one dimension should be non-integer
        let axis: number|null = null;
        for(let i=0; i< gridPt.length; i++) {
            if( Math.abs(Math.floor(gridPt[i]) - gridPt[i]) > tol ) {
                if(axis != null) {
                    // Shouldn't happen, if I understand marchingCubes
                    throw new Error("Mesh deviates from the grid!");
                }
                axis = i;
            }
        }

        if( axis === null) {
            // on a vertex
            return this.grid[Math.round(gridPt[0])]
                       [Math.round(gridPt[1])]
                       [Math.round(gridPt[2])];
        }

        let gridLowerVert: Vector3 = gridPt.slice() as Vector3,
            gridUpperVert: Vector3 = gridPt.slice() as Vector3;
        gridLowerVert[axis] = Math.floor(gridPt[axis]);
        gridUpperVert[axis] = Math.floor(gridPt[axis]) + 1;

        const lowerVert = this.grid[gridLowerVert[0]][gridLowerVert[1]][gridLowerVert[2]],
              upperVert = this.grid[gridUpperVert[0]][gridUpperVert[1]][gridUpperVert[2]];

        // project line between vertices onto the plane
        let projected: number[] | null = planeLineIntersection(normal, x0, sub(upperVert, lowerVert), lowerVert);

        if(projected === null) {
            throw new Error(`Plane ${normal} doesn't bisect ${lowerVert} -> ${upperVert}`);
        }
        return projected as Vector3;
    }

}