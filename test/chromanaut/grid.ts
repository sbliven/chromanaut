import 'mocha';
import {Grid} from '../../src/chromanaut/grid';
import {Vector3, Mesh} from 'isosurface';
import {expect} from 'chai';

function newGrid(dim: number | [number, number, number],
                 transform?: (x:number, y:number, z:number) => [number, number, number])
: Vector3[][][] {
    if( typeof(dim) === "number") {
        dim = [dim, dim, dim];
    }
    if(transform === undefined) {
        transform = (x:number, y:number, z:number) => [x, y, z];
    }
    let points: Vector3[][][] = new Array(dim[0]);
    for(let x=0; x<dim[0]; x++) {
        points[x] = new Array(dim[1]);
        for(let y=0; y<dim[1]; y++) {
            points[x][y] = new Array(dim[2]);
            for(let z=0; z<dim[2]; z++) {
                points[x][y][z] = transform(x, y, z);
            }
        }
    }
    return points;
}

///// sort a Vector3[]
//function sortPos(pos: Vector3[]): Vector3[] {
//    function vecCompare(a: Vector3, b: Vector3): number {
//        for(let i=0;i<a.length;i++) {
//            let n = a[i] - b[i];
//            if(n != 0) {
//                return n;
//            }
//        }
//        return 0;
//    }
//    return pos.sort(vecCompare);
//}
///// Permute indices of a triangle to start with the lowest index
//function sortTri(tri: Vector3): Vector3 {
//    if( tri[0] <= tri[1]) {
//        if(tri[0] <= tri[2]) {
//            // 0 smallest
//            return tri;
//        }
//    } else {
//        if(tri[1] <= tri[2]) {
//            // 1 smallest
//            return [tri[1], tri[2], tri[0]];
//        }
//    }
//    // 2 smallest
//    return [tri[2], tri[0], tri[1]];
//}
///// Sort a list of triangles
//function sortTris(tris: Vector3[]) {
//    return sortPos(tris.map(sortTri));
//}

describe('Grid', function() {
    describe('intersectWithPlane', function() {
        it('simple aligned grid, z=.5', function() {
            let points = newGrid(2);
            let grid = new Grid(points);
//                        console.log(JSON.stringify(grid));

            let z = .5;
            let mesh = grid.intersectWithPlane([0,0,1], [0,0,z]);
            
            let expectedPos = [[0,0,z], [1,0,z], [1,1,z], [0,1,z]],
                expectedTri = [[1, 2, 0], [2, 3, 0]],
                expectedEdg = [[1,2], [0,1], [2,3], [0, 3]];
            let resultPos = mesh.positions,
                resultTri = mesh.cells,
                resultEdg = mesh.edges;
            
            expect(resultPos).to.deep.equal(expectedPos);
            expect(resultTri).to.deep.equal(expectedTri);
            expect(resultEdg).to.deep.equal(expectedEdg);
//            console.log(JSON.stringify(mesh));
        });
        it('skewy grid', function() {
            let basis = [[1,0,1], [0,1,1], [1,1,1]];
            let points = newGrid(2, (x,y,z) => [
                x*basis[0][0] + y*basis[1][0] + z*basis[2][0],
                x*basis[0][1] + y*basis[1][1] + z*basis[2][1],
                x*basis[0][2] + y*basis[1][2] + z*basis[2][2],
            ]);
            let grid = new Grid(points);
//            console.log(JSON.stringify(grid));
            
            let z = 1.5;
            let mesh = grid.intersectWithPlane([0,0,1], [0,0,z]);
            
            let expectedPos = [[1,.5, z], [.5, 1, z], [1.5, 1, z], [1, 1.5, z], [1.5, .5, z], [.5, 1.5, z]],
                expectedTri = [[2,5,3],[4,5,2],[4,1,5],[4,0,1]],
                expectedEdg = [[3,5], [2,3], [2,4], [1,5], [0,4], [0,1]];
            let resultPos = mesh.positions,
                resultTri = mesh.cells,
                resultEdg = mesh.edges;

//            console.log(JSON.stringify(mesh));

            expect(resultPos).to.deep.equal(expectedPos);
            expect(resultTri).to.deep.equal(expectedTri);
            expect(resultEdg).to.deep.equal(expectedEdg);
        });
        it('scaled aligned grid, z=.5', function() {
            let points = newGrid(2, (x,y,z) => [2*x, 3*y, z]);
            let grid = new Grid(points);
//            console.log(JSON.stringify(grid));

            let z = .5;
            let mesh = grid.intersectWithPlane([0,0,1], [0,0,z]);
            
            let expectedPos = [[0,0,z], [2,0,z], [2,3,z], [0,3,z]],
                expectedTri = [[1, 2, 0], [2, 3, 0]],
                expectedEdg = [[1,2], [0,1], [2,3], [0, 3]];
            let resultPos = mesh.positions,
                resultTri = mesh.cells,
                resultEdg = mesh.edges;
            
//            console.log(JSON.stringify(mesh));
            expect(resultPos).to.deep.equal(expectedPos);
            expect(resultTri).to.deep.equal(expectedTri);
            expect(resultEdg).to.deep.equal(expectedEdg);
        });

    });
});