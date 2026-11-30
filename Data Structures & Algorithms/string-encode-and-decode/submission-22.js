class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        if(!strs.length){
            return ""
        }
        for(let str of strs){
            res += `${str.length}_${str}`
        } 
       return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
      if(!str.length){
        return []
      }
      let result = []
      let i = 0
      while(i < str.length){
        let j = i;
         while(str[j] != '_'){
            j+=1;
         }
         let le = str.slice(i, j)
         result.push(str.slice(j+1, parseInt(le)+j+1));
         i = parseInt(le)+j+1
     }
     return result
    }
}