interface Params {
  id?: string;
  element?: string;
  text?: string;
  classes: string[];
  parent?: HTMLElement;
  type?: string;
  value?: string;
  placeholder?: string;
  name?: string;
}
export function getRandomColor(): { r: number; g: number; b: number } {
  const r = Math.floor(Math.random() * 255);
  const g = Math.floor(Math.random() * 255);
  const b = Math.floor(Math.random() * 255);
  return { r, g, b };
}
export function addGenericAttributes(element: HTMLElement, params: Params): void {
  if (params.text) {
    element.textContent = params.text;
  }
  if (params.classes) {
    for (let i = 0; i < params.classes.length; i += 1) {
      element.classList.add(params.classes[i]);
    }
  }
  if (params.parent) {
    params.parent.append(element);
  }
  if (params.id) {
    element.id = params.id;
  }
}

export function createButton(params: Params): HTMLButtonElement {
  const element: HTMLButtonElement = document.createElement('button');
  addGenericAttributes(element, params);
  if (params.value) {
    element.value = params.value;
  }
  if (params.name) {
    element.name = params.name;
  }
  return element;
}

export function createInput(params: Params): HTMLInputElement {
  const element: HTMLInputElement = document.createElement('input');
  addGenericAttributes(element, params);
  if (params.type) {
    element.type = params.type;
  }
  if (params.value) {
    element.value = params.value;
  }
  if (params.placeholder) {
    element.placeholder = params.placeholder;
  }
  if (params.name) {
    element.name = params.name;
  }
  return element;
}

export function createElement(params: Params): HTMLElement {
  let element: HTMLElement;
  if (params.element) {
    element = document.createElement(params.element);
  } else {
    element = document.createElement('div');
  }
  addGenericAttributes(element, params);
  return element;
}

export function drawButton(button: HTMLButtonElement, handler: () => void): void {
  button.addEventListener('click', () => handler());
}

export function drawWheelButton(button: HTMLButtonElement, handler: (element: HTMLButtonElement) => void): void {
  button.addEventListener('click', () => handler(button));
}
export function toRad(deg: number): number {
  return deg * (Math.PI / 180.0);
}
export function toDeg(rad: number): number {
  return rad * (180.0 / Math.PI);
}
export function randomRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export function easeOutSine(x: number): number {
  return Math.sin((x * Math.PI) / 2);
}
export function getPercent(input: number, min: number, max: number): number {
  return ((input - min) * 100) / (max - min) / 100;
}
