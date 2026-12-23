// Non-optimal solution

class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        let left = 0
        let right = s1.length;

        let count1 = {};

        for(let char of s1) {
            count1[char] = (count1[char] || 0) + 1
        }

        while(right <= s2.length) {
            let count2 = {}
            let current = Object.keys(count1).length

            for(let char of s2.slice(left, right)) {
                count2[char] = (count2[char] || 0) + 1
            }

            for(let key of Object.keys(count2)) {
                if(count2[key] === count1[key]) {
                    current--
                }
            }

            if(current === 0) return true

            left++
            right++
        }

        return false;
    }
}

