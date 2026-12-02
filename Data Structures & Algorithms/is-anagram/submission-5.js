class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        //  if char aren't the same,break.
        if(s.length !== t.length){
         return false
        }
       const count = new Map();
     for (const char of s) {
      count.set(char, (count.get(char) || 0) +  1);
    }
    
       for(const char of t){
          if (!count.get(char)) {
             return false;
           }
         count.set(char, (count.get(char) || 0) - 1);
        }
       return true;
    }
}