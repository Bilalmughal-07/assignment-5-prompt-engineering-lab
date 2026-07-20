# Mission 4: Refactor Text Analyzer

This document outlines the process of refactoring a messy, beginner-level text analyzer using prompt engineering. We compare the original unformatted code, the AI's refactored suggestion, and our final manually improved version.

---

## 1. The Original Messy Code

The original text analyzer was functional but had poor formatting, confusing names, and redundant loops that traversed the text and word arrays multiple times.

```javascript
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
```

---

## 2. The Refactoring Prompt

*Style: Focus on readability, formatting, and performance (reducing redundant loops), written naturally by an intern.*

```text
Hey, I have a messy JavaScript function that analyzes text. It works, but the formatting is inconsistent, variables are named poorly, and it repeats loop iterations unnecessarily. Can you help me refactor it to be clean, readable for beginners, well-formatted, and efficient (reducing the loops)? Make sure the output behavior remains exactly the same.

Here is the messy code:
[Original Code]
```

---

## 3. AI Refactored Output

```javascript
function analyzeText(text) {
  // Input validation
  if (typeof text !== 'string') {
    return {
      charCount: 0,
      wordCount: 0,
      sentenceCount: 0,
      longestWord: ''
    };
  }

  const charCount = text.length;

  // Split words by space and filter out empty items
  const words = text.split(' ').filter(word => word !== '' && word !== '\n');
  const wordCount = words.length;

  // Count sentences by checking punctuation
  let sentenceCount = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '.' || text[i] === '!' || text[i] === '?') {
      sentenceCount++;
    }
  }

  // Find longest word
  let longestWord = '';
  for (let i = 0; i < words.length; i++) {
    const cleanWord = words[i].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
    if (cleanWord.length > longestWord.length) {
      longestWord = cleanWord;
    }
  }

  return {
    charCount,
    wordCount,
    sentenceCount,
    longestWord
  };
}
```

---

## 4. AI Mistake & Manual Improvements

Although the AI improved formatting and naming, it missed opportunities to write cleaner, more idiomatic JavaScript:

1. **Multiple Array Traversals**:
   The AI kept separate loops and filters for words. We can consolidate this logic. Finding the longest word can be done using a modern, readable array method like `.reduce()` or a single `.forEach()`, which is cleaner than multiple loops.
2. **Naive Word Splitting**:
   The AI splits words *only* by spaces (`text.split(' ')`). If the text contains tabs (`\t`) or newlines (`\n`) as word dividers, `split(' ')` fails to separate them correctly.
   * **My Manual Fix**: I updated the splitter to use `text.split(/\s+/)`. This regex splits on *any* whitespace (spaces, tabs, newlines), which is much more robust for word analysis.
3. **Regex Punctuation Removal**:
   The AI regex `/[.,\/#!$%\^&\*;:{}=\-_`~()]/g` was missing some common punctuation (like brackets or double quotes).
   * **My Manual Fix**: I replaced it with `/[^\w\s-]/g` (non-word, non-space, non-hyphen), which is cleaner, shorter, and removes all punctuation in one go while retaining letters and numbers.

---

## 5. Final Refactored Code

The final version is saved in `src/textAnalyzer.js`. It contains clean variable names, standard formatting, efficient array processing, and robust regex patterns.
