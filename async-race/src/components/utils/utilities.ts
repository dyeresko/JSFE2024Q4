import { Car, CarEngine, Winner } from '../types/types';

type Parameters_ = {
  id?: string;
  element?: string;
  text?: string;
  classes: string[];
  parent?: HTMLElement;
  type?: string;
  value?: string;
  placeholder?: string;
  name?: string;
};

export function getRandomColor(): string {
  const r = Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, '0');
  const g = Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, '0');
  const b = Math.floor(Math.random() * 256)
    .toString(16)
    .padStart(2, '0');
  return `#${r}${g}${b}`;
}
export function addGenericAttributes(element: HTMLElement, parameters: Parameters_): void {
  if (parameters.text) {
    element.textContent = parameters.text;
  }
  if (parameters.classes) {
    for (let i = 0; i < parameters.classes.length; i += 1) {
      element.classList.add(parameters.classes[i]);
    }
  }
  if (parameters.parent) {
    parameters.parent.append(element);
  }
  if (parameters.id) {
    element.id = parameters.id;
  }
}

export function createButton(parameters: Parameters_): HTMLButtonElement {
  const element: HTMLButtonElement = document.createElement('button');
  addGenericAttributes(element, parameters);
  if (parameters.value) {
    element.value = parameters.value;
  }
  if (parameters.name) {
    element.name = parameters.name;
  }
  return element;
}

export function createInput(parameters: Parameters_): HTMLInputElement {
  const element: HTMLInputElement = document.createElement('input');
  addGenericAttributes(element, parameters);
  if (parameters.type) {
    element.type = parameters.type;
  }
  if (parameters.value) {
    element.value = parameters.value;
  }
  if (parameters.placeholder) {
    element.placeholder = parameters.placeholder;
  }
  if (parameters.name) {
    element.name = parameters.name;
  }
  return element;
}

export function createElement(parameters: Parameters_): HTMLElement {
  const element: HTMLElement = parameters.element
    ? document.createElement(parameters.element)
    : document.createElement('div');
  addGenericAttributes(element, parameters);
  return element;
}

export function drawButton(button: HTMLButtonElement, handler: () => void): void {
  button.addEventListener('click', () => handler());
}

export function drawWheelButton(button: HTMLButtonElement, handler: (element: HTMLButtonElement) => void): void {
  button.addEventListener('click', () => handler(button));
}

export function toDeg(rad: number): number {
  return rad * (180 / Math.PI);
}

export function easeOutSine(x: number): number {
  return Math.sin((x * Math.PI) / 2);
}
export function getPercent(input: number, min: number, max: number): number {
  return ((input - min) * 100) / (max - min) / 100;
}
export async function loadSVG(url: string, color?: string) {
  const response = await fetch(url);
  const svgText = await response.text();

  const temporaryDiv = document.createElement('div');
  temporaryDiv.innerHTML = svgText;
  const svgElement = temporaryDiv.querySelector('svg');

  if (svgElement !== null && color !== undefined) {
    svgElement.setAttribute('fill', color);
  }
  return svgElement;
}

export function toggleInputs(disabled: boolean) {
  document.querySelectorAll('input, button').forEach((element) => {
    if (element instanceof HTMLInputElement || element instanceof HTMLButtonElement) {
      element.disabled = disabled;
    }
  });
}
export function isCarType(data: unknown): data is Car {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    typeof data.id === 'number' &&
    'name' in data &&
    typeof data.name === 'string' &&
    'color' in data &&
    typeof data.color === 'string' &&
    (!('isValid' in data) || typeof data.isValid === 'boolean')
  );
}

export function isCarEngineType(data: unknown): data is CarEngine {
  return (
    typeof data === 'object' &&
    data !== null &&
    'velocity' in data &&
    typeof data.velocity === 'number' &&
    'distance' in data &&
    typeof data.distance === 'number' &&
    (!('isValid' in data) || typeof data.isValid === 'boolean')
  );
}

export function isWinner(data: unknown): data is Winner {
  return (
    typeof data === 'object' &&
    data !== null &&
    'id' in data &&
    typeof data.id === 'number' &&
    'wins' in data &&
    typeof data.wins === 'number' &&
    'time' in data &&
    typeof data.time === 'number' &&
    (!('isValid' in data) || typeof data.isValid === 'boolean')
  );
}
