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
export type Winner = {
  id: number;
  wins: number;
  time: number;
};

export type WinnerRow = {
  id: number;
  carSprite: SVGSVGElement;
  name: string;
  wins: number;
  time: number;
};
