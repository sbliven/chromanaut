import * as spaces from "color-space";
import {hslPicker, rgbPicker} from "../chromanaut/main";
import {SelectionManager} from "../chromanaut/selection";

type PickerMode = "rgb" | "hsl";

function parseValue(value: string | null): number[] | null {
  if (!value) {
    return null;
  }

  const parsed = value.split(",").map((item) => Number(item.trim()));
  if (parsed.some((item) => Number.isNaN(item))) {
    return null;
  }
  return parsed;
}

export class ChromanautPickerElement extends HTMLElement {
  static observedAttributes = ["mode", "value", "width", "height"];

  private canvas: HTMLCanvasElement;
  private selection?: SelectionManager;
  private suppressAttributeSync = false;
  private readonly onSelectionChanged = (event: Event): void => {
    const detail = (event as CustomEvent).detail as {color: number[]; oldcolor: number[]};
    this.suppressAttributeSync = true;
    this.setAttribute("value", detail.color.join(","));
    this.suppressAttributeSync = false;
    this.dispatchEvent(
      new CustomEvent("colorchange", {
        detail: {
          color: detail.color,
          oldColor: detail.oldcolor,
          mode: this.mode
        }
      })
    );
  };

  constructor() {
    super();
    const root = this.attachShadow({mode: "open"});
    this.canvas = document.createElement("canvas");
    this.canvas.style.display = "block";
    this.canvas.style.width = "100%";
    this.canvas.style.height = "100%";
    root.appendChild(this.canvas);
  }

  connectedCallback(): void {
    this.ensureSize();
    this.setupPicker();
  }

  attributeChangedCallback(name: string, _oldValue: string | null, _newValue: string | null): void {
    if (!this.isConnected) {
      return;
    }

    if (name === "width" || name === "height") {
      this.ensureSize();
      this.setupPicker();
      return;
    }

    if (name === "mode") {
      this.setupPicker();
      return;
    }

    if (name === "value" && !this.suppressAttributeSync) {
      const value = parseValue(this.getAttribute("value"));
      if (value && this.selection) {
        this.selection.selection = value;
      }
    }
  }

  get mode(): PickerMode {
    return this.getAttribute("mode") === "hsl" ? "hsl" : "rgb";
  }

  set mode(value: PickerMode) {
    this.setAttribute("mode", value);
  }

  get value(): number[] | undefined {
    return this.selection?.selection;
  }

  set value(next: number[] | undefined) {
    if (next && this.selection) {
      this.selection.selection = next;
    }
  }

  private ensureSize(): void {
    const width = Number(this.getAttribute("width") ?? this.clientWidth ?? 320);
    const height = Number(this.getAttribute("height") ?? this.clientHeight ?? 180);
    this.canvas.width = Number.isFinite(width) && width > 0 ? width : 320;
    this.canvas.height = Number.isFinite(height) && height > 0 ? height : 180;
    this.style.display = "inline-block";
  }

  private setupPicker(): void {
    const initialValue = parseValue(this.getAttribute("value"));
    if (this.selection) {
      this.selection.removeEventListener("colorselected", this.onSelectionChanged as EventListener);
    }

    if (this.mode === "hsl") {
      let seed = initialValue ?? [128, 128, 128];
      if (this.selection && this.selection.space.name !== spaces.hsl.name) {
        const converted = this.selection.space.hsl(this.selection.selection);
        if (converted) {
          seed = converted;
        }
      }
      const selection =
        this.selection && this.selection.space.name === spaces.hsl.name
          ? this.selection
          : new SelectionManager(seed, spaces.hsl);
      this.selection = selection;
      hslPicker(this.canvas, selection);
    } else {
      let seed = initialValue ?? [128, 128, 128];
      if (this.selection && this.selection.space.name !== spaces.rgb.name) {
        const converted = this.selection.space.rgb(this.selection.selection);
        if (converted) {
          seed = converted;
        }
      }
      const selection =
        this.selection && this.selection.space.name === spaces.rgb.name
          ? this.selection
          : new SelectionManager(seed, spaces.rgb);
      this.selection = selection;
      rgbPicker(this.canvas, selection);
    }

    this.selection.addEventListener("colorselected", this.onSelectionChanged as EventListener);
  }
}

export function registerChromanautPicker(tagName = "chromanaut-picker"): void {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, ChromanautPickerElement);
  }
}
