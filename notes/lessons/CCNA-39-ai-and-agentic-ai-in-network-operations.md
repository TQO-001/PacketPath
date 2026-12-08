# Lesson 39 — AI and Agentic AI in Network Operations

> **Course:** CCNA 200-301 v2.0  
> **Phase:** AI and Network Operations and Management  
> **Exam domain:** AI and Network Operations and Management  
> **Weight:** 10%  
> **Level:** Beginner-first  
> **Tags:** agentic AI, generative AI, prompt components, data classification

## Where this fits

AI can support network operations by summarising evidence, drafting commands and helping troubleshoot—but the engineer remains responsible for validation and change control.

## Today's learning objectives

By the end of this lesson, you should be able to:

- Explain the purpose of AI and Agentic AI in Network Operations in plain language.
- Describe the core behaviour: Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations,….
- Interpret the worked example and identify how you would verify the expected result.
- Complete the guided lab and troubleshoot at least one failure safely.

## 1. Understand the concept

Generative AI creates text/code from prompts. Predictive AI identifies patterns or forecasts outcomes from data. Agentic AI can plan and perform sequences of actions using tools, within permissions and safeguards. For network operations, the important questions are: what data is being shared, what actions can the agent take, how is the result verified, and who approves changes? A useful prompt specifies persona, task instructions, relevant data, classification constraints and output format. Never expose secrets, personal data or sensitive topology details to an unapproved system.

## 2. Visualise it

![AI and Agentic AI in Network Operations diagram](../diagrams/ops-stack.svg)

*Read the diagram from left to right. Explain what each device or stage is doing before moving to the commands.*

## 3. Worked example

A safe prompt asks an assistant to review a redacted `show interfaces` output, identify likely causes of rising CRC errors, list evidence and propose read-only verification commands. It explicitly says not to change configuration and asks for uncertainty to be stated.

## 4. Cisco CLI / useful commands

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

**Command discipline:** Know whether a command is operational (`show`), configuration-changing, or disruptive. Verify the platform and interface names before entering commands. Use Packet Tracer, a local lab or explicitly authorised equipment.

## 5. Hands-on lab

Use a fictional, redacted device output. Write two prompts: one vague and one with persona, task, data classification, constraints and output format. Compare which gives more verifiable results.

## 6. Troubleshooting

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

Use this sequence whenever possible: **symptom → scope → evidence → hypothesis → safe test → correction → verification**.

## 7. Python networking connection

Python scripts can validate structured output (for example JSON fields) from an AI-assisted workflow. Never let unvalidated generated text execute directly on network devices.

Keep Python as the companion track. The networking concept comes first; the script should reinforce it, not hide the reasoning.

## 8. Knowledge check

Answer before revealing the explanation.

**1. What is the main purpose of AI and Agentic AI in Network Operations?**

<details><summary>Reveal answer</summary>

Describe agentic AI’s role and select a safe, well-structured prompt for network operations.

</details>

**2. Which commands or configuration evidence help you verify AI and Agentic AI in Network Operations?**

<details><summary>Reveal answer</summary>

Use these in the lesson lab:

Prompt structure
1. Persona: “Act as a network operations assistant.”
2. Task: “Analyse this redacted output.”
3. Data classification: “This sample contains no production secrets.”
4. Constraints: “Do not propose configuration changes.”
5. Output: “Return evidence, likely causes and safe checks.”

</details>

**3. A fault occurs while working with AI and Agentic AI in Network Operations. What should you investigate first?**

<details><summary>Reveal answer</summary>

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

</details>

## 9. Recommended video

**Cisco CCNA v2.0 — AI and network operations topic search**  
[Open the recommended video/search](<https://www.youtube.com/results?search_query=agentic+AI+network+operations+prompt+engineering+Cisco+CCNA>)

The video is supplementary. Follow this lesson and Cisco's v2.0 blueprint as the source of truth. Some free CCNA playlists were created for earlier blueprint versions; use overlapping explanations for fundamentals and return here for v2.0-specific objectives.

## 10. YouTube teaching script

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


## 11. Before you move on

- [ ] I can explain this without reading the lesson.
- [ ] I completed the lab or explained why my simulator does not support it.
- [ ] I can identify the key command/output for verification.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

---

*PacketPath — CCNA Study Room. Original learning notes for personal study; align final exam preparation with Cisco's official exam topics.*
