import { Model } from '../model/model';
import { GarageView } from '../view/garage/garage-view';

export class GarageController {
  public view!: GarageView;
  public page: string;
  public carNameToCreate: string;
  public carColorToCreate: string;
  private model: Model;
  constructor() {
    this.model = new Model();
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
}
