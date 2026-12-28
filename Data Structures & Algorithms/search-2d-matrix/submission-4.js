class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        // let m = matrix.length,
        //     n = matrix[0].length;
        // for(let i=0;i<m;i++) {
        //     for(let j=0;j<n;j++) {
        //         if(matrix[i][j] === target) return true
        //     }
        // }
        // return false;

        let rows = matrix.length,
            cols = matrix[0].length,
            left = 0,
            right = rows * cols - 1;

        while(left <= right) {
            let mid = left + Math.floor((right-left)/2);
            let findRow = Math.floor(mid / cols),
                findCols = Math.floor(mid % cols),
                targetMid = matrix[findRow][findCols];
            if(targetMid === target) return true
            else if(targetMid < target) left = mid + 1;
            else right = mid - 1;
        }
        return false
    }
}
