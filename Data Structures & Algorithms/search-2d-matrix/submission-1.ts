class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let left = 0;
        let right = matrix.length - 1;

        while(left <= right) {
            let mid = Math.floor((left + right) /2)
            let first = 0;
            let last = matrix[mid].length - 1
            
            if(target >= matrix[mid][first] && target <= matrix[mid][last]) {
                // target should exist between first and last, else it's not present
                if(target === matrix[mid][first] || target === matrix[mid][last]) {
                    return true;
                }
                
                while(first <= last) {
                    let innerMid = Math.floor((first+last)/2)

                    if(target === matrix[mid][innerMid]) {
                        return true
                    } else if(target < matrix[mid][innerMid]) {
                        last = innerMid - 1
                    } else {
                        first = innerMid + 1
                    }
                }

                return false;
                
            } else if (target < matrix[mid][first]) {
                right = mid - 1;
            } else {
                left = mid + 1
            } 
        }

        return false
    }
}