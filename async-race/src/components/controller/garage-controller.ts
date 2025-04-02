import { Model } from '../model/model';
import { GarageView } from '../view/garage/garage-view';

export class GarageController {
  public view!: GarageView;
  public page: string;
  private model: Model;
  constructor() {
    this.model = new Model();
    const garagePageNumber = sessionStorage.getItem('garagePageNumber');
    this.page = garagePageNumber === null ? '1' : garagePageNumber;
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
  }
  public async handleNextClick(): Promise<void> {
    const pageNumber = Number.parseInt(this.page) + 1;
    if (await this.updateCars(pageNumber)) {
      this.page = pageNumber.toString();
      this.view.updatePage(this.page);
    }
  }
}
