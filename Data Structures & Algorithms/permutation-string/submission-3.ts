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
        let count2 = {}

        for(let char of s1) {
            count1[char] = (count1[char] || 0) + 1
        }

        for(let char of s2.slice(left, right)) {
            count2[char] = (count2[char] || 0) + 1
        }


        while(right <= s2.length) {
            let current = Object.keys(count1).length;

            for(let key of Object.keys(count2)) {
                if(count2[key] === count1[key]) {
                    current--
                }
            }

            if(current === 0) return true

            count2[s2[left]] -= 1
            count2[s2[right]] = (count2[s2[right]] || 0) + 1

            left++
            right++
        }

        return false;
    }
}

