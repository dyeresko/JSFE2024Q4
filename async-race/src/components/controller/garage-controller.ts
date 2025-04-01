import { Model } from '../model/model';
import { GarageView } from '../view/garage/garage-view';

export class GarageController {
  public view!: GarageView;
  private model: Model;
  constructor() {
    this.model = new Model();
  }
  public async updateCars(page = 1): Promise<void> {
    const cars = await this.model.getCars(page);
    this.view.updateGarage(cars);
  }
  public async updateTotalCount(): Promise<void> {
    const totalCount = await this.model.getTotalCars();
    console.log(totalCount);
    this.view.updateTotalCount(totalCount);
  }
}
