import { carBrands, carModels } from '../data/car-names';
import { Model } from '../model/model';
import { Router } from '../router/router';
import { Car, CarEngine, CarState } from '../types/types';
import {
  createElement,
  getRandomColor,
  isCarEngineType,
  isCarState,
  isCarType,
  isWinner,
  toggleInputs,
} from '../utils/utilities';
import { GarageView } from '../view/garage/garage-view';

export class GarageController {
  public view: GarageView;
  public page: string;
  public carNameToCreate: string;
  public carColorToCreate: string;
  public carStates: CarState[];
  public raceField: HTMLElement;
  private model: Model;
  private carToUpdate: Car;
  constructor() {
    this.view = new GarageView(this, new Router(createElement({ element: 'div', classes: ['undefined'] }), this));
    this.carStates = [];
    this.raceField = createElement({ element: 'div', classes: ['undefined'] });
    this.model = new Model();
    this.carToUpdate = { id: 0, name: '', color: '' };
    const pageFromStorage = sessionStorage.getItem('garagePageNumber');
    this.page = pageFromStorage === null ? '1' : pageFromStorage;
    const carNameFromStorage = sessionStorage.getItem('carNameToCreate');
    this.carNameToCreate = carNameFromStorage === null ? '' : carNameFromStorage;
    const carColorFromStorage = sessionStorage.getItem('carColorToCreate');
    this.carColorToCreate = carColorFromStorage === null ? '' : carColorFromStorage;
  }

  public async updateCars(page = 1): Promise<boolean> {
    const cars = await this.model.getCars(page);
    if (cars.length > 0) {
      this.view.updateGarage(cars);
      sessionStorage.setItem('garagePageNumber', page.toString());
      return true;
    }
    return false;
  }
  public async updateTotalCount(): Promise<void> {
    const totalCount = await this.model.getTotalCars();
    this.view.updateTotalCount(totalCount);
  }

  public async handlePrevClick(): Promise<void> {
    const pageNumber = Number.parseInt(this.page) - 1;
    if (pageNumber > 0 && (await this.updateCars(pageNumber))) {
      this.page = pageNumber.toString();
      this.view.updatePage(this.page);
    }
    const raceButton = document.querySelector('.race-button');
    if (raceButton) this.toggleButton(raceButton, false);
  }
  public async handleNextClick(): Promise<void> {
    const pageNumber =
      Number.parseInt(this.page) * this.model.garageLimit < Number.parseInt(await this.model.getTotalCars())
        ? Number.parseInt(this.page) + 1
        : Number.parseInt(this.page);
    if (pageNumber !== Number.parseInt(this.page) && (await this.updateCars(pageNumber))) {
      this.page = pageNumber.toString();
      this.view.updatePage(this.page);
    }
    const raceButton = document.querySelector('.race-button');
    if (raceButton) this.toggleButton(raceButton, false);
  }

  public handleNameToCreateInput(name: string): void {
    this.carNameToCreate = name;
    sessionStorage.setItem('carNameToCreate', name);
  }
  public handleColorToCreateInput(color: string): void {
    this.carColorToCreate = color;
    sessionStorage.setItem('carColorToCreate', color);
  }

  public async handleConfirmCreationClick(): Promise<void> {
    await this.model.createCar({ name: this.carNameToCreate, color: this.carColorToCreate });
    await this.updateCars(Number.parseInt(this.page));
    await this.updateTotalCount();
    this.view.updatePage(this.page);
  }

  public async handleGenerateCarsClick(): Promise<void> {
    const numberOfCarsToGenerate = 100;
    for (let i = 0; i < numberOfCarsToGenerate; i++) {
      const brandIndex = Math.floor(Math.random() * carBrands.length);
      const modelIndex = Math.floor(Math.random() * carModels.length);
      const randomCarName = `${carBrands[brandIndex]} ${carModels[modelIndex]}`;
      const randomColor = getRandomColor();
      await this.model.createCar({ name: randomCarName, color: randomColor });
    }
    await this.updateCars(Number.parseInt(this.page));
    await this.updateTotalCount();
    this.view.updatePage(this.page);
  }
  public handleSelectClick(car: Car): void {
    const children = this.view.updateForm.children;
    [...children].forEach((child) => {
      if (child instanceof HTMLInputElement) {
        if (child.classList.contains('name-to-update')) {
          child.value = car.name;
        }
        if (child.classList.contains('color-to-update')) {
          child.value = car.color;
        }
      }
    });
    this.carToUpdate = car;
    this.view.drawModal(undefined, this.view.updateForm);
  }

  public handleNameToUpdateInput(name: string): void {
    this.carToUpdate.name = name;
  }

  public handleColorToUpdateInput(color: string): void {
    this.carToUpdate.color = color;
  }

  public async handleDeleteClick(id: number): Promise<void> {
    await this.model.deleteCar(id);
    await this.model.deleteWinner(id);
    await this.updateCars(Number.parseInt(this.page));
    await this.updateTotalCount();
    this.view.updatePage(this.page);
  }

  public async handleUpdateClick(): Promise<void> {
    await this.model.updateCar(this.carToUpdate);
    await this.updateCars(Number.parseInt(this.page));
    await this.updateTotalCount();
    this.view.updatePage(this.page);
    this.view.modal.closeModal();
  }
  public async handleStartEngineClick(
    id: number,
    stopButton: HTMLButtonElement,
    startButton: HTMLButtonElement
  ): Promise<void> {
    const carEngine = await this.model.startStopDriveEngine(id, 'started');
    const carState = this.carStates.find((carState) => carState.id === id);
    startButton.disabled = true;
    if (isCarState(carState)) {
      stopButton.disabled = false;
      if (isCarEngineType(carEngine)) {
        this.animateCar(id, carEngine);
      }
      try {
        await this.model.startStopDriveEngine(id, 'drive');
        startButton.disabled = false;
      } catch {
        console.log("Car has been stopped suddenly. It's engine was broken down.");
        carState.isAnimating = false;
      }
    }
  }

  public async handleStartRaceButton(): Promise<void> {
    const promises = [];
    toggleInputs(true);
    for (const carState of this.carStates) {
      const promise = this.model
        .startStopDriveEngine(carState.id, 'started')
        .then((carEngine) => {
          if (isCarEngineType(carEngine)) {
            this.animateCar(carState.id, carEngine);
          }
          return { id: carState.id, engine: carEngine };
        })
        .then(async (data) => {
          try {
            await this.model.startStopDriveEngine(carState.id, 'drive');
            return data;
          } catch (error) {
            carState.isAnimating = false;
            throw error;
          }
        });
      promises.push(promise);
    }
    this.processWinner(promises);
  }
  private async processWinner(promises: Promise<{ id: number; engine: unknown }>[]): Promise<void> {
    Promise.any(promises)
      .then(async (result) => {
        return { car: await this.model.getCar(result.id), engine: result.engine };
      })
      .then(async (carInfo) => {
        toggleInputs(false);
        const raceButton = document.querySelector('.race-button');
        if (raceButton) this.toggleButton(raceButton, true);
        const stopStartButtons = document.querySelectorAll('.start-button, .stop-button');
        for (const button of stopStartButtons) {
          this.toggleButton(button, true);
        }
        if (isCarType(carInfo.car) && isCarEngineType(carInfo.engine)) {
          const winnerTime = Number.parseFloat((carInfo.engine.distance / carInfo.engine.velocity / 1000).toFixed(2));
          this.view.drawModal(`${carInfo.car.name} won this race in ${winnerTime} seconds!`);
          const existingWinner = await this.model.getWinner(carInfo.car.id);
          if (isWinner(existingWinner)) {
            if (existingWinner.time > winnerTime) {
              existingWinner.time = winnerTime;
            }
            existingWinner.wins += 1;
            await this.model.updateWinner(existingWinner);
          } else {
            await this.model.createWinner({ id: carInfo.car.id, wins: 1, time: winnerTime });
          }
        }
      })
      .catch(() => {
        toggleInputs(false);
        const raceButton = document.querySelector('.race-button');
        if (raceButton) this.toggleButton(raceButton, true);
        const stopStartButtons = document.querySelectorAll('.start-button, .stop-button');
        for (const button of stopStartButtons) {
          this.toggleButton(button, true);
        }
      });
  }
  public async handleStopEngineClick(
    id: number,
    button: HTMLButtonElement,
    startButton: HTMLButtonElement
  ): Promise<void> {
    const carState = this.carStates.find((carState) => carState.id === id);
    if (carState) {
      this.model.startStopDriveEngine(carState.id, 'stopped').then(() => {
        carState.isAnimating = false;
        carState.carSprite.setAttribute('transform', `translate(0, 0) matrix(-1, 0, 0, 1, 0, 0)`);
        button.disabled = true;
        startButton.disabled = false;
      });
    }
  }

  private toggleButton(button: Element, disabled: boolean) {
    if (button instanceof HTMLButtonElement) {
      button.disabled = disabled;
    }
  }

  public async handleResetClick(): Promise<void> {
    for (const carState of this.carStates) {
      await this.model.startStopDriveEngine(carState.id, 'stopped');
      carState.isAnimating = false;
      carState.carSprite.setAttribute('transform', `translate(0, 0) matrix(-1, 0, 0, 1, 0, 0)`);
    }
    const raceButton = document.querySelector('.race-button');
    if (raceButton) this.toggleButton(raceButton, false);
    const startButtons = document.querySelectorAll('.start-button');
    const stopButtons = document.querySelectorAll('.stop-button');
    for (const button of startButtons) {
      this.toggleButton(button, false);
    }

    for (const button of stopButtons) {
      this.toggleButton(button, true);
    }
  }

  private animateCar(id: number, carEngine: CarEngine): void {
    const carState = this.carStates.find((carState) => carState.id === id);
    const raceField = document.querySelector('.race-field');
    if (raceField !== null && raceField instanceof HTMLElement) {
      this.raceField = raceField;
    }
    if (isCarState(carState)) {
      carState.isAnimating = true;
      let startTime = 0;
      let carX = 0;
      let velocity = 0;
      const animate = (timestamp: number) => {
        if (carState.isAnimating) {
          requestAnimationFrame(animate);
        }
        if (startTime === 0) {
          startTime = timestamp;
        }
        const elapsed = (timestamp - startTime) / 1000;
        const distance = this.raceField.offsetWidth - carState.carSprite.width.baseVal.value;
        if (carX >= distance || carEngine.velocity === 0) {
          console.log(distance);
          carState.isAnimating = false;
        }
        velocity = distance / (carEngine.distance / carEngine.velocity / 1000);
        carX = velocity * elapsed;
        if (carState.isAnimating) {
          carState.carSprite.setAttribute('transform', `translate(${carX}, 0) matrix(-1, 0, 0, 1, 0, 0)`);
        }
      };
      requestAnimationFrame(animate);
    }
  }
}
