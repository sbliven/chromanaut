// Tests for util.ts

import {planeLineIntersection} from '../../src/chromanaut/util';
import {describe, expect, it} from 'vitest';

describe('Util', function() {
    describe('planeLineIntersection', function() {
        it('z=1 with vertical line', function() {
            // Z=1 plane
            let plane = [0,0,1],
                x0 = [0,0,1];
            let p0 = [1,1,0],
                line = [0,0,2];
            let expected = [1,1,1];
            
            let result = planeLineIntersection(plane, x0, line, p0);
            
            expect(result).to.deep.equal(expected);
        });
        it('z=2 with tilty line', function() {
            // Z=1 plane
            let plane = [0,0,1/2],
                x0 = [0,0,2];
            let p0 = [0,0,0],
                line = [1,1,1];
            let expected = [2,2,2];
            
            let result = planeLineIntersection(plane, x0, line, p0);
            
            expect(result).to.deep.equal(expected);
        });
        it('xyz=1 with y axis', function() {
            let plane = [1,1,1],
                x0 = [1/3, 1/3, 1/3];
            let p0 = [0,0,0],
                line = [0,1,0];
            let expected = [0,1,0];
            
            let result = planeLineIntersection(plane, x0, line, p0);
            
            expect(result).to.deep.equal(expected);
        });
        it('xyz=1 with tilty line', function() {
            let plane = [1,1,1],
                x0 = [1/3, 1/3, 1/3];
            let p0 = [0,0,0],
                line = [1,1,1];
            let expected = [1/3, 1/3, 1/3];
            
            let result = planeLineIntersection(plane, x0, line, p0);
            
            expect(result).to.deep.equal(expected);
        });
    });
});