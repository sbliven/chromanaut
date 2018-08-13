// Utility functions, mostly mathematical

/** Tolerance for floating point equivalence */
export const tol = 1e-16;

/**
 * Euclidean distance squared between two arrays
 */
export function distance2(a: number[], b: number[]): number {
    if(a.length != b.length) {
        throw RangeError("Input lengths don't match");
    }
    let sum = 0;
    for(let i=0;i<a.length;i++) {
        let d = a[i] - b[i];
        sum += d*d;
    }
    return sum;
}
/**
 * Euclidean distance between two arrays
 */
export function distance(a: number[], b: number[]): number {
    return Math.sqrt(distance2(a,b));
}

/**
 * 2-norm squared (x*x)
 */
export function norm2(x: number[]): number {
    let sum = 0;
    for(let i=0;i<x.length;i++) {
        sum += x[i]*x[i]
    }
    return sum;
}
/**
 * 2-norm
 */
export function norm(x: number[]): number {
    return Math.sqrt(norm2(x));
}

/**
 * Inner (dot) product a*b
 */
export function dot(a: number[], b: number[]): number {
    if(a.length != b.length) {
        throw RangeError("Input lengths don't match");
    }
    let sum = 0;
    for(let i=0;i<a.length;i++) {
        sum += a[i]*b[i];
    }
    return sum;
}

/**
 * vector addition a+b
 *
 * No side effects.
 */
export function add(a: number[], b: number[]): number[] {
    if(a.length != b.length) {
        throw RangeError("Input lengths don't match");
    }
    let c = new Array(a.length)
    for(let i=0;i<a.length;i++) {
        c[i] = a[i] + b[i];
    }
    return c;
}

/**
 * vector subtraction a-b
 *
 * No side effects.
 */
export function sub(a: number[], b: number[]): number[] {
    if(a.length != b.length) {
        throw RangeError("Input lengths don't match");
    }
    let c = new Array(a.length)
    for(let i=0;i<a.length;i++) {
        c[i] = a[i] - b[i];
    }
    return c;
}

/**
 * Scale a vector by a scalar
 */
export function scale(x: number[], s: number) {
    let y = new Array(x.length)
    for(let i=0;i<x.length;i++) {
        y[i] = x[i]*s;
    }
    return y;
}

/**
 * Find line-plane intersection
 * 
 * The plane is defined by a normal vector n satisfying
 *
 *   n*x = 1
 *
 * The line is defined by a point p0 and a vector l satisfying
 *
 *   d*l + p0 = x
 *
 * This method returns the unique intersection point. If the line and plane are parallel it
 * returns null. In this case the caller should check if p0 satisfies the plane equation to
 * determine whether the whole line is in the plane or parallel to it.
 *
 * @param plane Plane normal, with the length providing the distance of the plane from the origin
 * @param p0 A point on the line
 * @param line A vector parallel to the line
 * @return The single point of intertersection, or null if the line and plane are parallel
 */
export function planeLineIntersection(plane: number[], p0: number[], line: number[]): number[] | null {
    // find a point in our plane
    // Use the closest axis-crossing to the origin
    let maxdim = 0,
        maxval = plane[0];
    for(let i=1;i<plane.length;i++) {
        if( plane[i] > maxval) {
            maxdim = i;
            maxval = plane[i]
        }
    }
    let x0 = new Array(plane.length).fill(0);
    x0[maxdim] = 1/maxval;
    
//    console.log(`x0=${x0}`);
    
    // d = (x0 - p0)*n / l*n
    const offset = sub(x0, p0),
          numerator = dot(offset, plane),
          denom = dot(line, plane);
    
//    console.log(`offset=${offset}`);
//    console.log(`numerator=${numerator}`);
//    console.log(`denom=${denom}`);

    if(numerator === 0) { // Add tolerance for numerical stability?
        // colinear
        return null;
    }
    
    const d = numerator / denom;
    
    let x = scale(line, d);
    x = add(x, p0);
    return x;
}

/**
 * Force a number into a particular range
 */
export function clip(x: number, lower: number, upper: number) {
    if(lower > upper) {
        let tmp = lower;
        lower = upper;
        upper = tmp;
    }
    if(x < lower) {
        return lower;
    } else if( x > upper) {
        return upper;
    } else {
        return x;
    }
}