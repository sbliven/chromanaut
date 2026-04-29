import {describe, expect, it} from "vitest";
import {JSDOM} from "jsdom";
import {rgb} from "color-space";
import {hslPicker, rgbPicker} from "../../src/chromanaut/main";

function createCanvas(width = 200, height = 120): HTMLCanvasElement {
  const dom = new JSDOM(
    `<!DOCTYPE html><html><body><canvas width="${width}" height="${height}"></canvas></body></html>`
  );
  const canvas = dom.window.document.querySelector("canvas");
  if (!canvas) {
    throw new Error("Canvas was not created");
  }
  Object.defineProperty(canvas, "getContext", {
    value: () => ({
      getImageData: (_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4),
        width: w,
        height: h
      }),
      putImageData: () => {},
      beginPath: () => {},
      stroke: () => {},
      moveTo: () => {},
      lineTo: () => {},
      arc: () => {},
      fill: () => {},
      lineWidth: 1,
      strokeStyle: "",
      fillStyle: ""
    })
  });
  return canvas;
}

describe("chromanaut/main", () => {
  it("rgbPicker initializes in rgb color space", () => {
    const picker = rgbPicker(createCanvas());
    expect(picker.space.space.name).toBe(rgb.name);
    expect(picker.viewports).toHaveLength(2);
  });

  it("hslPicker shares provided selection manager", () => {
    const base = rgbPicker(createCanvas());
    const linked = hslPicker(createCanvas(), base.space);

    expect(linked.space).toBe(base.space);
    base.space.selection = [12, 34, 56];
    expect(linked.space.selection).toEqual([12, 34, 56]);
    expect(linked.space.space.name).toBe(base.space.space.name);
  });
});
