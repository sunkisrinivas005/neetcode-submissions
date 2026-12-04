class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
         const S_A = s.replace(/[^a-zA-Z0-9]/g, "");
        let i = 0;
        let j = S_A.length-1;
        while(i <=S_A.length && j>=0){
             let p = S_A[i].toLowerCase();
             let k = S_A[j].toLowerCase();
            if( S_A[i].toLowerCase() != S_A[j].toLowerCase()) return false
             i++;
            j--
        }
        return true
    }
}
