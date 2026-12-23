class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        let left = 0
        let right = s1.length;

        let sortedS1 = s1.split('').sort().join('')

        while(right <= s2.length) {
            let sortedSubStr = s2.slice(left, right).split('').sort().join('')
            
            if(sortedSubStr === sortedS1) {
                return true
            }
            left++
            right++
        }

        return false;
    }
}

