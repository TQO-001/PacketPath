# CCNA 200-301 v2.0 — Lesson 39: AI and Agentic AI in Network Operations

> **Lesson 39** · Beginner · AI and Network Operations and Management  
> **Learning approach:** Practical learning, from beginner to exam-ready.

AI can support network operations by summarising evidence, drafting commands and helping troubleshoot—but the engineer remains responsible for validation and change control.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why AI and Agentic AI in Network Operations matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding AI and Agentic AI in Network Operations

Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations, the important questions are: what data is being shared, what actions can the agent take, how is the result verified, and who approves changes? A useful prompt specifies persona, task instructions, relevant data, classification constraints and output format. Never expose secrets, personal data or sensitive topology details to an unapproved system.

![Agentic AI loop with human approval](../diagrams/agentic-loop.svg)

*Observe, reason, propose, human approves, act, verify.*

## 2. Let's work through an example

A safe prompt asks an assistant to review a redacted `show interfaces` output, identify likely causes of rising CRC errors, list evidence and propose read-only verification commands. It explicitly says not to change configuration and asks for uncertainty to be stated.

## 3. AI and agentic AI in network operations

Generative AI can help summarise logs, explain command output, propose troubleshooting hypotheses and draft documentation. Agentic AI systems may plan and execute multi-step actions through tools. That increases the importance of permissions, approvals, scope limits and audit trails.

AI output can be wrong, incomplete or based on stale assumptions. Never paste sensitive credentials, private keys, customer details or restricted network diagrams into an unapproved AI service. Verify commands against official documentation and test proposed changes in a lab.

A useful prompt should specify:

- **Persona:** e.g. “Act as a network troubleshooting assistant.”
- **Context/data classification:** what environment and what information may be used.
- **Task/instructions:** what to analyse and what not to change.
- **Output format:** table of evidence, likely causes, checks and confidence.
- **Constraints:** read-only, no configuration changes, identify assumptions.

Example safe prompt:

> Review this sanitised `show interfaces` output from a lab switch. Identify counters that are increasing, explain possible causes, list read-only commands to gather more evidence, and separate observed facts from hypotheses. Do not suggest configuration changes yet.

## 4. Cisco CLI / useful commands

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 39 — AI and Agentic AI in Network Operations

Now let's put the idea into practice.

Use a fictional, redacted device output. Write two prompts: one vague and one with persona, task, data classification, constraints and output format. Compare which gives more verifiable results.

## 6. What can go wrong?

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 39

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

Name four components of a well-structured AI prompt.

<details><summary>Reveal answer and explanation</summary>

Persona, context/data classification, instructions/task, output format and constraints.

</details>

### Question 2

Why should an AI-generated configuration not be pasted directly into production?

<details><summary>Reveal answer and explanation</summary>

It may be wrong or unsafe; it must be reviewed, tested, authorised and audited.

</details>

### Question 3

What is the main purpose of AI and Agentic AI in Network Operations?

<details><summary>Reveal answer and explanation</summary>

Describe agentic AI’s role and select a safe, well-structured prompt for network operations.

</details>

### Question 4

Which commands or configuration evidence help you verify AI and Agentic AI in Network Operations?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

</details>

### Question 5

A fault occurs while working with AI and Agentic AI in Network Operations. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **AI and Agentic AI in Network Operations**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

Python scripts can validate structured output (for example JSON fields) from an AI-assisted workflow. Never let unvalidated generated text execute directly on network devices.

## Recommended video

**Cisco CCNA v2.0 — AI and network operations topic search**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=agentic+AI+network+operations+prompt+engineering+Cisco+CCNA>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **AI and Agentic AI in Network Operations**.

AI can support network operations by summarising evidence, drafting commands and helping troubleshoot—but the engineer remains responsible for validation and change control.

The core idea is this: Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations, the important questions are: what data is being shared, what actions can the agent take, how is the result verified, and who approves changes? A useful prompt specifies persona, task instructions, relevant data, classification constraints and output format. Never expose secrets, personal data or sensitive topology details to an unapproved system.

[DEMO — show the diagram and worked example]

Let's make that practical. A safe prompt asks an assistant to review a redacted show interfaces output, identify likely causes of rising CRC errors, list evidence and propose read-only verification commands. It explicitly says not to change configuration and asks for uncertainty to be stated.

For the lab, I'll follow this exercise: Use a fictional, redacted device output. Write two prompts: one vague and one with persona, task, data classification, constraints and output format. Compare which gives more verifiable results. If something fails, I'll gather evidence before making changes: AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Describe agentic AI’s role and select a safe, well-structured prompt for network operations. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 39 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 59 (v1.1-labelled AI/ML supplement)
- **Related lecture(s):** Intro to Network Automation; AI & Machine Learning supplement
- **Related lab(s):** No dedicated agentic-AI lab is listed in the published course outline
- **Alignment:** Partial match / v2.0 gap

Jeremy’s AI/ML supplement is helpful background, but it is not a substitute for the v2.0 agentic-AI and prompt-selection objectives. Use PacketPath WB-39 as the primary study and assessment exercise.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
