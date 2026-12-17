class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        function sudokuHelper(value) {
            let set = new Set();
            for (let ch of value) {
                if(ch === '.') continue
                if(set.has(ch)) return false 
                set.add(ch)
            }
            return true
        }

        for (let r = 0; r < 9; r++) {
            if (!sudokuHelper(board[r])) return false;
        }
        for (let c = 0; c < 9; c++) {
            let colList = [];
            for (let r = 0; r < 9; r++) {
                colList.push(board[r][c]);        // [row][column], column fixed
            }
            if (!sudokuHelper(colList)) return false;
        }
        for(let br = 0;br<3;br++) {
            for(let bc = 0;bc<3;bc++) {
                let col = [];
                for(let i=0;i<3;i++) {
                    for(let j=0;j<3;j++) {
                        col.push(board[br*3 + i][bc*3 + j])
                    }
                }
                if(!sudokuHelper(col)) return false
            }
        }
        return true;
    }
}
