import {vi} from "vitest";

const context2d = {
  getImageData: (x: number, y: number, width: number, height: number) => ({
    data: new Uint8ClampedArray(width * height * 4),
    width,
    height
  }),
  putImageData: vi.fn(),
  beginPath: vi.fn(),
  rect: vi.fn(),
  stroke: vi.fn(),
  moveTo: vi.fn(),
  lineTo: vi.fn(),
  arc: vi.fn(),
  fill: vi.fn(),
  lineWidth: 1,
  strokeStyle: "",
  fillStyle: ""
};

// jsdom does not implement canvas drawing; tests only need a minimal stub.
Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
  value: vi.fn(() => context2d as unknown as CanvasRenderingContext2D)
});
