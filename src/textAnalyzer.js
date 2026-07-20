/**
 * Analyzes the properties of a given text string.
 * 
 * Computes:
 * 1. Character count (including spaces/punctuation).
 * 2. Word count (splitting on any whitespace).
 * 3. Sentence count (matching '.', '!', and '?').
 * 4. Longest word (ignoring punctuation).
 * 
 * @param {any} text - The input text string to analyze.
 * @returns {Object} An object containing the counts and longest word.
 */
function analyzeText(text) {
  // Input validation: handle non-strings gracefully
  if (typeof text !== 'string') {
    return {
      charCount: 0,
      wordCount: 0,
      sentenceCount: 0,
      longestWord: ''
    };
  }

  const charCount = text.length;

  // Split by any sequence of whitespace characters (spaces, tabs, newlines)
  // and filter out empty string elements (e.g. from leading/trailing spaces)
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // Sentence count: search for standard end-of-sentence punctuation (. ! ?)
  let sentenceCount = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '.' || char === '!' || char === '?') {
      sentenceCount++;
    }
  }

  // Find the longest word by cleaning punctuation first
  const longestWord = words.reduce((currentLongest, word) => {
    // Remove non-word, non-space, non-hyphen characters
    const cleanWord = word.replace(/[^\w\s-]/g, '');
    return cleanWord.length > currentLongest.length ? cleanWord : currentLongest;
  }, '');

  return {
    charCount,
    wordCount,
    sentenceCount,
    longestWord
  };
}

module.exports = { analyzeText };
