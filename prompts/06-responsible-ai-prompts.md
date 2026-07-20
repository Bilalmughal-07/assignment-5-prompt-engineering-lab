# Mission 6: Responsible AI Policy (Responsible Prompts)

This document shows the progression of prompts used to generate the Responsible AI Policy.

---

## 1. The Bad Prompt
*Style: Short, vague, doesn't mention code privacy or verification rules.*

```text
write a responsible ai policy for a programmer
```

### AI Output #1
```text
A programmer must use AI tools to code quickly and ethically. Do not use AI to make malware. Ensure you check the code before sending it. Don't upload passwords.
```

---

## 2. The Better Prompt
*Style: Adds some specific areas like copy-pasting and data leakage, but lacks exact rules.*

```text
Write a markdown responsible AI policy for software developers. Include sections on data privacy (like not sharing client data), testing code manually, and honest disclosure when using AI tools for school or work assignments.
```

### AI Output #2
```markdown
# Developer Responsible AI Policy

## 1. Data Privacy
* Do not paste proprietary source code or client databases into public AI chats.
* Do not submit sensitive user data.

## 2. Code Verification
* Do not copy-paste code without reading it.
* Test the code manually before merging.

## 3. Transparency
* Disclose when you use AI tools for code generation in reports.
```

---

## 3. The Professional Prompt
*Style: Role-based, clear sections, comprehensive constraints, and best practices.*

```text
Act as a Senior AI Compliance Officer and Principal Engineer. Draft a "Responsible AI Policy" in markdown format for junior software engineering interns.

The policy must address three primary areas:
1. Data Privacy & Leakage: Specify rules for protecting passwords, client records, proprietary business code, and personal information (PII).
2. Code Safety & Accountability: Establish rules against blind copy-pasting, define verification guidelines (such as manual testing and regex validation), and clarify that the developer is fully responsible for bugs.
3. Transparency: Require honest disclosure of AI usage, logging prompts, and documenting AI failures in a tracking report.

Ensure the tone is professional, clear, and beginner-friendly.
```

*(This professional prompt was used to generate the core content of our `responsible-ai-policy.md` file.)*
