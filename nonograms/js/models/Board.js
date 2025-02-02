
export class Board {
  size = 5;
  gameCells = [];
  templateCells = [];
  tips = [];
  constructor(size, templateCells) {
    this.size = size;
    this.templateCells = templateCells;
    this.gameCells = Array.from({length: this.size}, (v, i) =>
      Array.from({length: this.size}, (k, j) => {
        return 0
      }));
    this.createTips();
  }
  createTips(board) {
    const rowTips = [];
    for (let i = 0; i < this.size;  i += 1) {
      let counter = 0;
      const rowTip = [];
      for (let j = 0; j < this.size; j += 1) {
        if (this.templateCells[i][j] === 1) {
          counter += 1;
          if (j === this.size - 1 && counter > 0) {
            rowTip.push(counter);
          }
        } else {
          if (counter > 0) {
            rowTip.push(counter);
          }
          counter = 0;
        }
      }
      rowTips.push(rowTip);
    }
    this.tips.push(rowTips);
    const colTips = [];
    for (let i = 0; i < this.size;  i += 1) {
      let counter = 0;
      const coltTip = [];
      for (let j = 0; j < this.size; j += 1) {
        if (this.templateCells[j][i] === 1) {
          counter += 1;
          if (j === this.size - 1 && counter > 0) {
            coltTip.push(counter);
          }
        } else {
          if (counter > 0) {
            coltTip.push(counter);
          }
          counter = 0;
        }
      }
      colTips.push(coltTip);
    }
    this.tips.push(colTips);
    
  }
}