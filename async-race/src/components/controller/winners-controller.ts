import { Model } from '../model/model';
import { WinnerRow } from '../types/types';
import { createElement, isCarType, loadSVG } from '../utils/utilities';
import { WinnersView } from '../view/winners/winners-view';
import carURL from '../assets/images/car-icon.svg';
import { Router } from '../router/router';

export class WinnersController {
  public view: WinnersView;
  public page: string;
  private model: Model;

  constructor() {
    this.model = new Model();
    const pageFromStorage = sessionStorage.getItem('winnersPageNumber');
    this.page = pageFromStorage === null ? '1' : pageFromStorage;
    this.view = new WinnersView(this, new Router(createElement({ element: 'div', classes: ['undefined'] }), this));
  }

  public async updateSorting(): Promise<void> {
    const winCell = document.querySelector('.win-cell');
    const timeCell = document.querySelector('.time-cell');
    if (timeCell?.textContent === 'Best time (seconds)↓') {
      await this.updateWinners(Number.parseInt(this.page), 'time', 'DESC');
    } else if (timeCell?.textContent === 'Best time (seconds)↑') {
      await this.updateWinners(Number.parseInt(this.page), 'time', 'ASC');
    }
    if (winCell?.textContent === 'Wins↓') {
      await this.updateWinners(Number.parseInt(this.page), 'wins', 'DESC');
    } else if (winCell?.textContent === 'Wins↑') {
      await this.updateWinners(Number.parseInt(this.page), 'wins', 'ASC');
    }
  }

  public async updateWinners(
    page = 1,
    sort: 'id' | 'wins' | 'time' = 'time',
    order: 'ASC' | 'DESC' = 'ASC'
  ): Promise<boolean> {
    const winners = await this.model.getWinners(page, sort, order);
    const winnersRows: WinnerRow[] = [];
    for (const winner of winners) {
      const car = await this.model.getCar(winner.id);
      if (isCarType(car)) {
        const carSprite = await loadSVG(carURL, car.color);
        if (carSprite instanceof SVGSVGElement) {
          const winnerRow = {
            id: winnersRows.length + 1,
            carSprite: carSprite,
            name: car.name,
            wins: winner.wins,
            time: winner.time,
          };
          winnersRows.push(winnerRow);
        }
      }
    }
    if (winnersRows.length > 0) {
      this.view.updateWinners(winnersRows);
      sessionStorage.setItem('winnersPageNumber', page.toString());
      return true;
    }
    return false;
  }
  public async updateTotalCount(): Promise<void> {
    const totalCount = await this.model.getTotalWinners();
    this.view.updateTotalCount(totalCount);
  }
  public async handlePrevClick(): Promise<void> {
    const pageNumber = Number.parseInt(this.page) - 1;
    if (pageNumber > 0 && (await this.updateWinners(pageNumber))) {
      this.page = pageNumber.toString();
      this.updateSorting();
      this.view.updatePage(this.page);
    }
  }
  public async handleNextClick(): Promise<void> {
    const pageNumber = Number.parseInt(this.page) + 1;
    if (await this.updateWinners(pageNumber)) {
      this.page = pageNumber.toString();
      this.updateSorting();
      this.view.updatePage(this.page);
    }
  }

  public async handleTimeClick(th: HTMLTableCellElement): Promise<void> {
    const winCell = document.querySelector('.win-cell');
    if (winCell !== null) {
      winCell.textContent = 'Wins';
    }
    if (th.textContent === 'Best time (seconds)' || th.textContent === 'Best time (seconds)↓') {
      await this.updateWinners(Number.parseInt(this.page), 'time', 'ASC');
      th.textContent = 'Best time (seconds)↑';
    } else if (th.textContent === 'Best time (seconds)↑') {
      await this.updateWinners(Number.parseInt(this.page), 'time', 'DESC');
      th.textContent = 'Best time (seconds)↓';
    }
  }
  public async handleWinsClick(th: HTMLTableCellElement): Promise<void> {
    const timeCell = document.querySelector('.time-cell');
    if (timeCell !== null) {
      timeCell.textContent = 'Best time (seconds)';
    }
    if (th.textContent === 'Wins' || th.textContent === 'Wins↑') {
      await this.updateWinners(Number.parseInt(this.page), 'wins', 'DESC');
      th.textContent = 'Wins↓';
    } else if (th.textContent === 'Wins↓') {
      await this.updateWinners(Number.parseInt(this.page), 'wins', 'ASC');
      th.textContent = 'Wins↑';
    }
  }
}
