class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freq = new Map<number, number>();
        let res: number[] = []

        for (const num of nums) {
            freq.set(num, (freq.get(num) ?? 0) + 1);
        }

        let buckets = Array.from({length: nums.length+1}, () => []) 

        for(const [num, count] of freq) {
            buckets[count].push(num)
        }

        console.log(buckets)

       for(let i=buckets.length-1; i>=0; i--) {
            for (const num of buckets[i]) {
                res.push(num)

                if(res.length === k) return res
            }
       }
        return res
        
    }
}