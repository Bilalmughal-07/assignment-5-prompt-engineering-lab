# Assignment #5 – Prompt Engineering Battle Lab

This repository documents the implementation of **Assignment #5 – Prompt Engineering Battle Lab**. It serves as a practical showcase of Prompt Engineering techniques, branch-based GitHub workflows, manual verification strategies, responsible AI compliance, and structured JavaScript logic.

---

## 1. Assignment Overview & Objectives
The goal of this assignment is to build and refine a set of JavaScript utility modules using different prompt engineering styles, and to manage the code lifecycle using a professional GitHub issue-to-merge workflow. 

### Objectives
* **Prompt Engineering Progression**: Demonstrate how Bad, Better, and Professional prompts affect AI output quality.
* **GitHub Branch Workflow**: Follow a strict branch-based development cycle (Issue → Branch → Implementation → Commits → Pull Request → Code Review → Merge → Close Issue).
* **AI Output Analysis**: Identify common AI logic bugs, regex errors, and type coercion gaps, and manually write fixes.
* **Responsible AI Compliance**: Define policies on preventing data leakage (passwords, API keys, `.env` files) and documenting AI tools.
* **Plain JavaScript Foundations**: Code in standard ES6+ JavaScript with zero external libraries or frameworks to ensure beginner friendliness.

---

## 2. Repository Structure

```
assignment-5-prompt-engineering-lab/
├── README.md                     <-- This documentation file
├── .gitignore                    <-- Git exclusion rules
├── responsible-ai-policy.md      <-- Rules on credentials, PII, and security
├── ai-usage-report.md            <-- Logs of AI tools, mistakes, and token efficiency
├── .github/
│   └── pull_request_template.md  <-- PR template for AI evaluations and testing
├── prompts/
│   ├── 01-bad-vs-good-prompts.md   <-- Mission 1 password strength prompts
│   ├── 02-code-generation-prompts.md <-- Mission 2 form validator prompts
│   ├── 03-debugging-prompts.md     <-- Mission 3 discount calculator debugging
│   ├── 04-refactoring-prompts.md   <-- Mission 4 text analyzer refactoring
│   ├── 05-code-review-prompts.md   <-- Mission 5 senior engineer peer review
│   └── 06-responsible-ai-prompts.md <-- Mission 6 compliance officer prompts
├── src/
│   ├── passwordStrength.js       <-- Password strength evaluator
│   ├── validator.js              <-- Constraint-based form validator
│   ├── discountCalculator.js     <-- Safe discount calculator
│   └── textAnalyzer.js           <-- Refactored text analyzer utility
└── tests/
    └── manual-test-cases.md      <-- Logs of manual verification cases
```

---

## 3. Technologies Used
* **Logic**: Plain ES6+ JavaScript (Node.js runtime environment).
* **Testing**: Node.js core console runners.
* **Version Control**: Git & GitHub Web PR manager.
* **Process Tools**: Markdown formatting, PowerShell command line.

---

## 4. Prompt Engineering & GitHub Workflow

### Prompt Engineering Efficacy
Throughout the missions, we observed that vague prompts (e.g. *"Create a password checker"*) lead to naive, unsafe functions that crash on unexpected inputs. Moving to professional prompts—defining **Roles, Context, Constraints, Inputs, Outputs, and Edge Cases**—generates high-quality template structures, though manual checks are still required to fix regex boundary bugs.

### Branching Lifecycle
No code was committed directly to `main` after initial repository setup. The workflow follows:
1. Create a GitHub Issue with checklists and acceptance criteria.
2. Create and check out a local branch matching the issue (e.g. `feat/mission-2-form-validator`).
3. Write code, document prompts, log test cases, and create commits.
4. Push branch and open a Pull Request utilizing our custom PR Template.
5. Review the code (for Mission 6, we simulated peer review comments, updated the branch with a commit, and updated the PR).
6. Merge the PR and close the issue.

---

## 5. Manual Verification & How to Run

### How to Run Verification
Ensure Node.js is installed locally on your system. You can verify all code syntax and functionality using the command terminal:

```powershell
# 1. Clone the repository (if not already done)
git clone https://github.com/Bilalmughal-07/assignment-5-prompt-engineering-lab
cd assignment-5-prompt-engineering-lab

# 2. Verify files syntactically
node -c src/passwordStrength.js
node -c src/validator.js
node -c src/discountCalculator.js
node -c src/textAnalyzer.js
```

### Manual Test Log
All test cases, including edge cases (null inputs, empty values, strings containing whitespaces, boundary discounts, and numeric constraints) are documented in [`tests/manual-test-cases.md`](file:///c:/Users/Laptop%20House/Desktop/assignment-5-prompt-engineering-lab/tests/manual-test-cases.md).

---

## 6. Screenshots
You can capture and view screenshots of the workflow stages inside the `screenshots/` directory:
* `screenshots/01-github-issues.png` (All 6 Issues created at setup)
* `screenshots/02-branch-history.png` (Local/remote branches used for development)
* `screenshots/03-pr-review-update.png` (Responsible AI PR showing feedback and the update commit)
* `screenshots/04-test-logs.png` (Execution results of test runners)

---

## 7. Learning Summary & Future Improvements

### Learning Summary
* **AI Omissions**: AI model outputs commonly omit type checks or write narrow regex patterns (e.g. counting spaces as symbols, or stripping non-digits blindly). Manually reviewing AI code is mandatory.
* **Review Iteration**: Updating PRs with commits after review feedback guarantees code quality and teaches developers the value of collaborative engineering.
* **Separation of Concerns**: Caching compile regex blocks at module level and configuring flat coupons in configuration maps maintains clean, high-performance logic.

### Future Improvements
* **Unit Test Automation**: Introduce a testing framework like Jest or Mocha to replace manual console runner logs.
* **Continuous Integration**: Configure a GitHub Action runner to validate file syntax automatically on every PR commit.
* **TypeScript Transition**: Refactor the codebase into TypeScript to enforce parameter schemas and eliminate runtime type check errors.