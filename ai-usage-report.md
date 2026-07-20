# AI Usage Report

This report documents the use of AI assistance throughout the course of completing Assignment #5 - Prompt Engineering Battle Lab. It outlines the specific tools, prompt styles, token usage estimates, and the manual fixes applied to address AI generation limitations.

---

## Mission Logs

| Mission | AI Tool | Prompt Type | AI Help | AI Mistake | Manual Fix | Token Info (Est.) | Token Efficiency |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mission 1** | Gemini | Bad, Better, Professional | Generated the structure for `passwordStrength.js` return values and logic. | The special character regex matched space characters as symbols. Did not check empty strings. | Modified regex to `/[^a-zA-Z0-9\s]/` and added `password.length === 0` guard. | Input: ~1,300<br>Output: ~900<br>Total: ~2,200 | High (Direct structures preserved) |
| **Mission 2** | Gemini | Constraint-Based Code Gen | Wrote standard validation patterns for name, email, phone, and password inputs. | Stripped non-digits to check phone length but failed to catch letters in the string. | Added regex `phoneStructureRegex = /^\+?[0-9\s-]+$/` to reject alphanumeric letters. | Input: ~1,500<br>Output: ~1,100<br>Total: ~2,600 | Medium (Required regex rebuilds) |
| **Mission 3** | Gemini | Debugging (Expected vs Actual) | Identified floating point precision and missing guard crashes in discount calculations. | Wrote an early validation return that wiped the whole price to $0 if the discount was invalid. | Separated validation blocks so an invalid discount is set to 0 instead of wiping price. | Input: ~1,400<br>Output: ~1,000<br>Total: ~2,400 | High (Fast root-cause tracking) |
| **Mission 4** | Gemini | Refactoring (Redundant Loops) | Standardized indentations, renamed variables, and separated concerns in text analyzer. | Used space-only splitting (`split(' ')`) and a regex that missed punctuation marks. | Updated to split by `split(/\s+/)` to capture tabs/newlines, simplified regex to `/[^\w\s-]/g`. | Input: ~1,400<br>Output: ~1,000<br>Total: ~2,400 | High (Drastically improved formatting) |
| **Mission 5** | Gemini | Senior Peer Review | Recommended regex compilation caching and configuration object maps. | Proposed importing third-party libraries and async workers which violated rules. | Rejected libraries/workers, manually implemented compile-cached patterns and return normalization. | Input: ~1,400<br>Output: ~1,000<br>Total: ~2,400 | Medium (Filters required on suggestions) |
| **Mission 6** | Gemini | Responsible AI (Compliance) | Drafted sections for privacy, data protection, copy-pasting, and transparency. | Left out specific details on env files and API keys (drafted in review). | Added `.env` configuration file guidelines and API key rotation processes after PR feedback. | Input: ~1,200<br>Output: ~800<br>Total: ~2,000 | High (Draft structure followed) |

---

## Token Efficiency & Best Practices Summary

1. **Role-Based and Constraint-Based Prompting**:
   Specifying the role (e.g. "Expert JS Engineer", "AI Compliance Officer") and strict constraints (e.g. "return an object with keys isValid and errors") reduced iteration loops, saving input tokens that would have been wasted on correcting generic output shapes.
2. **Explicit Type Constraints**:
   Explicitly requesting input verification guards (e.g. type checks on parameters) prevented the AI from writing naive, fragile code, making the output immediately closer to production-ready.
3. **Manual Validation and Review**:
   As shown in the logs above, AI regularly makes minor regex omissions (like matching spaces as special characters or stripping non-digits blindly). Manual review remains crucial to prevent silent security and calculation bugs.
