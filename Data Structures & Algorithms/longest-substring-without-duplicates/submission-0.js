class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        if (!s.length) return 0;
        let seen = new Set();
        let left = 0;
        let max = 0;
        for(let r = 0; r < s.length; r++){
            while(seen.has(s[r])){
                seen.delete(s[left]);
                left++;
            }
            seen.add(s[r]);
            max = Math.max(max, seen.size);
        }
        return max;
    }
}
