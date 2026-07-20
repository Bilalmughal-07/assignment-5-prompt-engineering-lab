/**
 * A messy text analyzer function.
 * 
 * Issues:
 * - Inconsistent indentation and spacing.
 * - Single-letter/abbreviated variable names (x, y, arr, l, w, s).
 * - Duplicate loop operations over the array of words.
 * - Unnecessary nested loops and conditions.
 * 
 * @param {string} text - The input text to analyze.
 * @returns {Object} Analysis results.
 */
function analyzeText(text) {
if(typeof text !== 'string') {
return {charCount:0,wordCount:0,sentenceCount:0,longestWord:''}
}
   let x = text.length; // charCount
let y=0; // wordCount
  let arr = text.split(" ");
  for(let i=0; i<arr.length; i++) {
     if(arr[i] !== "" && arr[i] !== "\n") {
     y++;
     }
  }
   let s=0; // sentenceCount
   for(let i=0; i<text.length; i++) {
if(text[i]==='.'||text[i]==='!'||text[i]==='?') {
        s++;
}
   }
   let l = ""; // longestWord
   for(let i=0; i<arr.length; i++) {
     let w = arr[i].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
     if(w.length > l.length) {
       l = w;
     }
   }
return {
charCount: x,
  wordCount: y,
     sentenceCount: s,
  longestWord: l
};
}

module.exports = { analyzeText };
