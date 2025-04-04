import { Car, Winner } from '../types/types';
export class Model {
  private garageLimit: number;
  private winnersLimit: number;
  private domain: string;
  constructor() {
    this.garageLimit = 7;
    this.winnersLimit = 10;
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
    } catch {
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
    } catch {
      return {};
    }
  }

  public async deleteCar(id: number): Promise<unknown> {
    const url = `${this.domain}/garage/${id}`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch {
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
    } catch {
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
    const carToUpdate: Omit<Car, 'id'> = car;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(carToUpdate),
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

  public async getTotalWinners(): Promise<string> {
    const url = `${this.domain}/winners`;
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      const json = await response.json();
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return json.length;
    } catch {
      return '';
    }
  }

  public async getWinner(id: number): Promise<unknown> {
    const url = `${this.domain}/winners/${id}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch {
      return {};
    }
  }

  public async updateWinner(winner: Winner) {
    const url = `${this.domain}/winners/${winner.id}`;
    const winnerToUpdate: Omit<Winner, 'id'> = winner;
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(winnerToUpdate),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error(error);
    }
  }
  public async createWinner(winner: Winner) {
    const url = `${this.domain}/winners`;
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(winner),
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error(error);
    }
  }

  public async deleteWinner(id: number): Promise<unknown> {
    const url = `${this.domain}/winners/${id}`;
    try {
      const response = await fetch(url, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch {
      return {};
    }
  }
  public async getWinners(
    page = 1,
    sort: 'id' | 'wins' | 'time' = 'time',
    order: 'ASC' | 'DESC' = 'DESC'
  ): Promise<Winner[]> {
    const url = `${this.domain}/winners?_page=${page}&_limit=${this.winnersLimit}&_sort=${sort}&_order=${order}`;
    try {
      const response = await fetch(url, {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }
      return await response.json();
    } catch {
      return [];
    }
  }
}
