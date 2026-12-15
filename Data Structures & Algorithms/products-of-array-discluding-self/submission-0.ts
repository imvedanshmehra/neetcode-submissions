class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let prefix = []
        let suffix = []
        let result = []

        for (let i=0; i< nums.length; i++) {
            if(i===0) {
                prefix.push(1)
            } else {
                prefix.push(nums[i-1] * prefix[i-1])
            }
        }
        
        for (let j=nums.length-1; j>=0; j--) {
            if(j===nums.length-1) {
                suffix.unshift(1)
            } else {
                suffix.unshift(nums[j+1] * suffix[0])
            }
        }

        for(let k=0; k<suffix.length; k++) {
            result.push(suffix[k] * prefix[k])
        }

        return result;
    }
}
