import * as Pieces from './piece.mjs';

export default class Board {
    board = new Array(8).fill(null).map(() => new Array(8).fill(null));
    moves = [];

    constructor() {
        this.createPieces();
    }

    createPieces() {
        for (let i = 0; i < 8; i++) {
            new Pieces.Pawn(this, 1, [1, i]);
            new Pieces.Pawn(this, -1, [6, i]);
        }
        new Pieces.Rook(this, 1, [0, 0]);
        new Pieces.Rook(this, 1, [0, 7]);
        new Pieces.Rook(this, -1, [7, 0]);
        new Pieces.Rook(this, -1, [7, 7]);
        new Pieces.Knight(this, 1, [0, 1]);
        new Pieces.Knight(this, 1, [0, 6]);
        new Pieces.Knight(this, -1, [7, 1]);
        new Pieces.Knight(this, -1, [7, 6]);
        new Pieces.Bishop(this, 1, [0, 2]);
        new Pieces.Bishop(this, 1, [0, 5]);
        new Pieces.Bishop(this, -1, [7, 2]);
        new Pieces.Bishop(this, -1, [7, 5]);
        new Pieces.Queen(this, 1, [0, 3]);
        new Pieces.Queen(this, -1, [7, 3]);
        new Pieces.King(this, 1, [0, 4]);
        new Pieces.King(this, -1, [7, 4]);
    }

    setPiece(piece, position) {
        this.board[position[0]][position[1]] = piece;
        piece.position = position;
    }

    movePiece(piece, offset) {
        let dest = [piece.position[0] + offset[0], piece.position[1] + offset[1]];
        this.setPiece(null, piece.position);
        this.setPiece(piece, dest);
        piece.position = dest;
        this.moves.push([piece, offset]);
    }

    renderMove(piece, offset) {
        let dest = [piece.position[0] + offset[0], piece.position[1] + offset[1]];
        return (
            `${piece.getSymbol()} ` +
            `${renderPosition(piece.position)} -> ${renderPosition(dest)}`
        );
    }

    renderPosition(position) {
        return String.fromCharCode(97 + position[1]) + (position[0] + 1);
    }

    renderBoard() {
        let result = "";
        for (let row = 7; row >= 0; row--) {
            for (let col = 0; col < 8; col++) {
                let piece = this.board[row][col];
                result += piece? piece.getSymbol() : " ";
            }
            result += "\n";
        }
        return result;
    }
}

console.log(new Board().renderBoard());
