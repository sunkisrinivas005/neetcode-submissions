class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let hst = {};
        for(let k = 0; k < nums.length; k++){
          let diff = target - nums[k];
          if(hst[diff] || hst[diff] === 0){
            return [hst[diff], k+1]
          }else {
            hst[nums[k]] = k+1
          }
        }
      return false;
    }
}
