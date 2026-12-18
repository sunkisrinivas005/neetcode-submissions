class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let result = 0;
        let left = 0;
        let right = height.length -1;
        let leftMax = height[left];
        let rightMax = height[right];

        while(left < right){
             if(leftMax < rightMax){
                left++;
                leftMax = Math.max(height[left], leftMax);
                if (leftMax - height[left] > 0){
                   result += leftMax - height[left]
                } 
             }else {
                right--;
                rightMax = Math.max(height[right], rightMax)
                if(rightMax - height[right] > 0){
                     result += rightMax - height[right];
                }
             }
        }
        return result
    }
}
