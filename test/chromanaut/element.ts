import {afterEach, describe, expect, it} from "vitest";
import {ChromanautPickerElement, registerChromanautPicker} from "../../src/component/chromanaut-element";

describe("chromanaut element", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("registers and instantiates custom element", () => {
    registerChromanautPicker();
    const element = document.createElement("chromanaut-picker");
    document.body.appendChild(element);

    expect(element).toBeInstanceOf(ChromanautPickerElement);
    expect(element.shadowRoot?.querySelector("canvas")).toBeTruthy();
  });

  it("syncs value attribute and emits colorchange", async () => {
    registerChromanautPicker();
    const element = document.createElement("chromanaut-picker") as ChromanautPickerElement;
    element.setAttribute("width", "160");
    element.setAttribute("height", "120");
    document.body.appendChild(element);

    const eventPromise = new Promise<CustomEvent>((resolve) => {
      element.addEventListener("colorchange", (event) => resolve(event as CustomEvent), {once: true});
    });

    element.value = [10, 20, 30];
    const event = await eventPromise;

    expect(event.detail.color).toEqual([10, 20, 30]);
    expect(element.getAttribute("value")).toBe("10,20,30");
  });
});
