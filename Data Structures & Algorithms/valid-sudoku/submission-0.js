class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let rows = {};
        let colums = {};
        let boxes = {};
        
        for(let i = 0; i<9;i++){
            rows[i] = new Set();
            colums[i] = new Set();
            boxes[i] = new Set();
        }
        
        for(let i = 0; i < 9; i++){
            for (let j = 0; j <9; j++){
            let num = board[i][j];
            let boxIndex = Math.floor(i / 3) * 3 + Math.floor(j / 3);
            
            if(num == ".") continue;
            
            if(
            rows[i].has(num) || colums[j].has(num) || boxes[boxIndex].has(num)
            ){
                return false
            }
            rows[i].add(num);
            colums[j].add(num);
            boxes[boxIndex].add(num)
            }
        }
        return true
        }
}
