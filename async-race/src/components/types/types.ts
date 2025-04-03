export type Car = {
  name: string;
  color: string;
  id: number;
};
export type CarEngine = {
  velocity: number;
  distance: number;
};
export type CarState = {
  id: number;
  isAnimating: boolean;
  carSprite: SVGSVGElement;
};
