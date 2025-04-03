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

  public async getCar(id: number): Promise<unknown> {
    const url = `${this.domain}/garage/${id}`;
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
      return {};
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
  public async createCar(car: Omit<Car, 'id'>) {
    const url = `${this.domain}/garage`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(car),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error(error);
    }
  }
  public async updateCar(car: Car) {
    const url = `${this.domain}/garage/${car.id}`;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(car),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error(error);
    }
  }
  public async startStopDriveEngine(id: number, status: 'started' | 'stopped' | 'drive'): Promise<unknown> {
    const url = `${this.domain}/engine?id=${id}&status=${status}`;
    const response = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
    return await response.json();
  }
}
