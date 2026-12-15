class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let result = []
        let suffix = 1

        for (let i=0; i< nums.length; i++) {
            result.push(i === 0 ? 1 : nums[i-1] * result[i-1])
        }

        for(let j=result.length-1; j>=0; j--) {
            result[j] = result[j] * suffix
            suffix = nums[j] * suffix
        }

        return result;
    }
}
