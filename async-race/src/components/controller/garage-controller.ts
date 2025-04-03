import { carBrands, carModels } from '../data/car-names';
import { Model } from '../model/model';
import { Car, CarEngine } from '../types/types';
import { getRandomColor } from '../utils/utilities';
import { GarageView } from '../view/garage/garage-view';

export class GarageController {
  public view!: GarageView;
  public page: string;
  public carNameToCreate: string;
  public carColorToCreate: string;
  private model: Model;
  private carToUpdate: Car;
  constructor() {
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
    console.log(cars);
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
  }
  public async handleNextClick(): Promise<void> {
    const pageNumber = Number.parseInt(this.page) + 1;
    if (await this.updateCars(pageNumber)) {
      this.page = pageNumber.toString();
      this.view.updatePage(this.page);
    }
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
  public handleSelectClick(car: Car) {
    const children = this.view.updateForm.children;
    [...children].forEach((child) => {
      if (child instanceof HTMLInputElement || child instanceof HTMLButtonElement) {
        child.disabled = false;
        if (child.classList.contains('name-to-update')) {
          child.value = car.name;
        }
        if (child.classList.contains('color-to-update')) {
          child.value = car.color;
        }
      }
    });
    this.carToUpdate = car;
  }

  public handleNameToUpdateInput(name: string) {
    this.carToUpdate.name = name;
  }

  public handleColorToUpdateInput(color: string) {
    this.carToUpdate.color = color;
  }

  public async handleUpdateClick() {
    await this.model.updateCar(this.carToUpdate);
    await this.updateCars(Number.parseInt(this.page));
    await this.updateTotalCount();
    this.view.updatePage(this.page);
  }
  public async handleStartEngineClick(id: number, carSprite: SVGSVGElement, raceField: HTMLElement) {
    const carEngine = await this.model.startStopDriveEngine(id, 'started');
    if (this.isCarEngineType(carEngine)) {
      this.animateCar(id, carSprite, carEngine, raceField);
    }
  }
  public animateCar(id: number, carSprite: SVGSVGElement, carEngine: CarEngine, raceField: HTMLElement) {
    let isAnimating = true;
    let startTime = 0;
    let carX = 0;
    let velocity = 0;
    console.log(carSprite, carEngine, raceField);
    this.model.startStopDriveEngine(id, 'drive').then((status) => {
      if (status === 500) {
        isAnimating = false;
      }
    });
    function animate(timestamp: number) {
      if (startTime === 0) {
        startTime = timestamp;
      }
      const elapsed = (timestamp - startTime) / 1000;
      const distance = raceField.offsetWidth - carSprite.width.baseVal.value;
      velocity = distance / (carEngine.distance / carEngine.velocity / 1000);
      carX = velocity * elapsed;
      if (carX >= distance) {
        carX = distance;
        isAnimating = false;
      }
      carSprite.setAttribute('transform', `translate(${carX}, 0) matrix(-1, 0, 0, 1, 0, 0)`);
      if (isAnimating) {
        requestAnimationFrame(animate);
      }
    }
    requestAnimationFrame(animate);
  }

  public isCarEngineType(data: unknown): data is CarEngine {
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
}
