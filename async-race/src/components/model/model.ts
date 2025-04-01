import { Car } from '../types/types';
export class Model {
  private garageLimit: number;
  private domain: string;
  constructor() {
    this.garageLimit = 7;
    this.domain = 'http://localhost:3000';
  }
  public async getCars(page = 1): Promise<Car[]> {
    const url = `${this.domain}/garage?_page=${page}&_limit=${this.garageLimit}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error(error);
      return [];
    }
  }
  public async getTotalCars(): Promise<string> {
    const url = `${this.domain}/garage`;
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      const json = await response.json();
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return json.length;
    } catch (error) {
      console.error(error);
      return '';
    }
  }
}
