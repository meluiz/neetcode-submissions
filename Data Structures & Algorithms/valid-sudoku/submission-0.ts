class Solution {
  /**
   * @param {character[][]} board
   * @return {boolean}
   */
  isValidSudoku(board: string[][]): boolean {
    const rows = Array.from({ length: 9 }, () => new Set<string>());
    const cols = Array.from({ length: 9 }, () => new Set<string>());
    const boxes = Array.from({ length: 9 }, () => new Set<string>());

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const value = board[r][c];

        if (value === ".") {
          continue;
        }

        const box = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        if (rows[r].has(value) || cols[c].has(value) || boxes[box].has(value)) {
          return false;
        }

        rows[r].add(value);
        cols[c].add(value);
        boxes[box].add(value);
      }
    }

    return true;
  }
}

/**
 * 
 * 
 
 row[0]column[0], row[0]column[1], row[0]column[2],
 row[1]column[0], row[1]column[1], row[1]column[2],
 row[2]column[0], row[2]column[1], row[2]column[2],


 row[0]column[3], row[0]column[4], row[0]column[5],
 row[1]column[3], row[1]column[4], row[1]column[5],
 row[2]column[3], row[2]column[4], row[2]column[5],


 row[0]column[6], row[0]column[7], row[0]column[8],
 row[1]column[6], row[1]column[7], row[1]column[8],
 row[2]column[6], row[2]column[7], row[2]column[8],

 [
    1, 2, .,
    4, ., .,
]

 */
