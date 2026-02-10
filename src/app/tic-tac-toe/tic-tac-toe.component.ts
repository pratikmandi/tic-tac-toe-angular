import { Component } from '@angular/core';

@Component({
  selector: 'app-tic-tac-toe',
  templateUrl: './tic-tac-toe.component.html',
  styleUrls: ['./tic-tac-toe.component.css']
})
export class TicTacToeComponent {
  board: string[] = Array(9).fill('');
  currentPlayer: string = 'X';
  winner: string | null = null;
  isDraw: boolean = false;

  makeMove(index: number): void {
    if (this.isMoveInvalid(index)) return;

    this.board[index] = this.currentPlayer;
    this.updateState(index);
  }

  private isCellOccupied(index: number): boolean {
    return this.board[index] !== '';
  }

  private isGameOver(): boolean {
    return this.winner !== null || this.isDraw;
  }

  private isMoveInvalid(index: number): boolean {
    return this.isCellOccupied(index) || this.isGameOver()
  }

  private switchPlayer(): void {
    this.currentPlayer = this.currentPlayer === 'X' ? '0' : 'X'
  }

  private checkWinner(): boolean {
    const winningCombination = [
      [ 0, 1, 2 ],
      [ 3, 4, 5 ],
      [ 6, 7, 8 ],
      [ 0, 3, 6 ],
      [ 1, 4, 7 ],
      [ 2, 5, 8 ],
      [ 0, 4, 8 ],
      [ 2, 4, 6 ],
    ];

    for (let i=0; i<winningCombination.length; i++) {
      const [a,b,c] = winningCombination[i]

      if (
        this.board[a] === this.currentPlayer &&
        this.board[b] === this.currentPlayer &&
        this.board[c] === this.currentPlayer
      ) {
        return true
      }
    }
    return false
  }

  private isBoardFull(): boolean {
    return this.board.every((cell)=> cell != '')
  }

  private updateState(index: number) {
    if (this.checkWinner()) {
      this.winner = this.currentPlayer
    } else if (this.isBoardFull()) {
      this.isDraw = true;
    } else {
      this.switchPlayer()
    }
  }

  resetGame(): void {
    this.board = Array(9).fill('')
    this.currentPlayer = 'X'
    this.isDraw = false
    this.winner = null
  }
}
