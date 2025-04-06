import { WinnersController } from '../../controller/winners-controller';
import { Router } from '../../router/router';
import { WinnerRow } from '../../types/types';
import { createButton, createElement, drawButton } from '../../utils/utilities';
import './winners.css';

export class WinnersView {
  public main: HTMLElement;
  public router: Router;
  public winnersHeading: HTMLElement;
  public winnersHeadingName: string;
  public page: HTMLElement;
  public table: HTMLTableElement;
  private controller: WinnersController;
  constructor(controller: WinnersController, router: Router) {
    this.controller = controller;
    this.page = createElement({ element: 'span', classes: ['page'], text: this.controller.page });
    this.router = router;
    this.main = router.main;
    this.winnersHeadingName = 'Winners';
    this.winnersHeading = createElement({
      element: 'h1',
      classes: ['garage-heading'],
      text: `${this.winnersHeadingName}()`,
      parent: this.main,
    });
    this.table = document.createElement('table');
    this.drawTableHead();
    this.table.classList.add('winners-table');
  }
  public draw(): void {
    document.body.append(this.main);
    this.drawPagination();
    this.main.append(this.table);
    this.controller.updateTotalCount();
    this.controller.updateWinners(Number.parseInt(this.controller.page));
  }
  private drawPagination(): void {
    const pagination = createElement({ element: 'div', classes: ['pagination'], parent: this.main });
    this.drawPrevButton(pagination);
    pagination.append(this.page);
    this.drawNextButton(pagination);
  }
  private drawPrevButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'prev-button'],
        parent: parent,
        text: 'Prev',
      }),
      () => {
        this.controller.handlePrevClick();
      }
    );
  }
  private drawNextButton(parent: HTMLElement): void {
    drawButton(
      createButton({
        element: 'button',
        classes: ['ui-button', 'next-button'],
        parent: parent,
        text: 'Next',
      }),
      () => {
        this.controller.handleNextClick();
      }
    );
  }
  public updateTotalCount(totalCount: string): void {
    this.winnersHeading.textContent = `${this.winnersHeadingName}(${totalCount})`;
  }
  public updatePage(page: string): void {
    this.page.textContent = page;
  }

  private drawTableHead(): void {
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    const headers = ['№', 'Car', 'Name', 'Wins', 'Best time (seconds)'];
    headers.forEach((headerText) => {
      const th = document.createElement('th');
      th.textContent = headerText;
      headerRow.append(th);
      if (headerText === 'Wins') {
        th.classList.add('win-cell');
        th.addEventListener('click', () => {
          this.controller.handleWinsClick(th);
        });
      }
      if (headerText === 'Best time (seconds)') {
        th.classList.add('time-cell');
        th.addEventListener('click', () => {
          this.controller.handleTimeClick(th);
        });
      }
    });
    thead.append(headerRow);
    this.table.append(thead);
  }

  private drawTableBody(winnerRows: WinnerRow[]) {
    const tbody = document.createElement('tbody');
    for (const winnerRow of winnerRows) {
      const row = document.createElement('tr');
      Object.values(winnerRow).forEach((value) => {
        const td = document.createElement('td');
        if (value instanceof SVGSVGElement) {
          td.append(value);
        } else {
          td.textContent = value.toString();
        }
        row.append(td);
      });
      tbody.append(row);
    }
    this.table.append(tbody);
  }

  public updateWinners(winnerRows: WinnerRow[]): void {
    this.table.querySelector('tbody')?.remove();
    this.drawTableBody(winnerRows);
  }
}
