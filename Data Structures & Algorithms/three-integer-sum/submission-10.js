class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
   let result = [];
   let sorted = nums.sort((a, b) => a-b);
   for (let i = 0; i< sorted.length-2 ; i++){
    
     if( i > 0 && sorted[i] == sorted[i-1]){
          continue;
     }

     let left = i+1
     let right = sorted.length - 1;
    
     while (left < right){
        let sum = sorted[left] + sorted[right] + sorted[i];
         if(sum > 0){
            right--
         }
       else if(sum < 0){
         left++
       }
       else {
         result.push([sorted[left], sorted[right], sorted[i]])
         left++;
         right--
         
         //skipping the duplicates
         while (left < right && sorted[left] === sorted[left-1]){
           left++
         }
         while (left < right && sorted[right] === sorted[right+1]){
           right--
         }
       } 
     }
     
   }
  return result
}
}
