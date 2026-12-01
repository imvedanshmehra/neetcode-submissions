class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let l = 0
        let r = heights.length - 1;
        let maxWater = 0;
        
        while(l < r) {
            let area = Math.min(heights[l], heights[r]) * (r-l);
            maxWater = Math.max(maxWater, area)
            
            if(heights[l] <= heights[r]) {
                l++
            } else  {
                r--
            }
        }

        return maxWater;
    }
}


1