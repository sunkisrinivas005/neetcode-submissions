class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
topKFrequent(nums, k) {
     let items = {};
  let result = [];
    for (let num of nums) {
        items[num] = (items[num] || 0) + 1;
    }
  const buckets = Array.from(
        { length: nums.length + 1 },
        () => []
    );
  for (let [num, count] of Object.entries(items)){
         buckets[count].push(Number(num))
  }
  for(let p = buckets.length-1; p>=0; p--){
     for (let num of buckets[p]){
       result.push(num)
       
       if(result.length === k){
         return result;
       }
     }
  }
}
}
