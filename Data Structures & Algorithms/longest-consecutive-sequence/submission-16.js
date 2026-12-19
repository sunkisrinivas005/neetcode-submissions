class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if (nums.length === 0) return 0;
        const numset = new Set(nums);
        let maxCount = 0;
        for(let value of numset){
            if(!numset.has(value-1)){
                let count = 1;
                let currentNum = value;
                while(numset.has(currentNum+1)){
                    count++;
                    currentNum++   
                }
                maxCount = Math.max(count, maxCount)
            }
        }
        return maxCount
    }
}
