class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        if (nums.length === 0) return 0;
        const set = new Set(nums);
        let maxCount = 0;
       for(let value of set){
          if(!set.has(value -1)){
              let count = 1;
              let currentNum= value
              while(set.has(currentNum + 1)){
                count++
                currentNum++
              }
              maxCount = Math.max(maxCount, count)
          }
       }
       return maxCount
    }
}