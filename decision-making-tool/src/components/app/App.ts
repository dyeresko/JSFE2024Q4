import { ListController } from '../controller/ListController';
import { ListView } from '../view/list/ListView';
export class App {
  public controller: ListController;
  public view: ListView;
  constructor() {
    this.controller = new ListController();
    this.view = new ListView(this.controller);
  }
  public start(): void {
    this.view.draw();
  }
}
