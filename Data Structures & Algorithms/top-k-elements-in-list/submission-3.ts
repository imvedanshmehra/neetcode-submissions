class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const freq = new Map<number, number>();
        let res: number[] = []
        // Track maxFreq to stop wasting loops for unused buckets in a long arrays
        let maxFreq = 0;

        for (const num of nums) {
            let count = (freq.get(num) ?? 0) + 1
            freq.set(num, count);
            if(count > maxFreq) maxFreq = count;
        }

        let buckets = Array.from({length: maxFreq+1}, () => []) 

        for(const [num, count] of freq) {
            buckets[count].push(num)
        }

        // Stop the loop at i>0 instead of i===0 since for any number in the map appears atleast once
       for(let i=buckets.length-1; i>0; i--) {
            for (const num of buckets[i]) {
                res.push(num)

                if(res.length === k) return res
            }
       }
        return res
        
    }
}