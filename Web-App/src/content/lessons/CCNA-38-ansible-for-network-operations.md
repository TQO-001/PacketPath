# CCNA 200-301 v2.0 — Lesson 38: Ansible for Network Operations

> **Lesson 38** · Beginner · AI and Network Operations and Management  
> **Learning approach:** Practical learning, from beginner to exam-ready.

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

Let's break this down properly before we start entering commands.

## Today's learning objectives

By the end of this lesson, you should be able to:

1. Explain why Ansible for Network Operations matters and describe its main role.
2. Describe the main concepts and how they fit into a network.
3. Follow the worked example and explain what is happening.
4. Identify the commands or evidence used to verify the expected result.
5. Complete the practical lab and investigate a basic fault.

---

---

## 1. Understanding Ansible for Network Operations

Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

![Ansible](../diagrams/ansible.svg)

*Control node runs a playbook against an inventory of devices over SSH.*

## 2. Let's work through an example

A playbook runs a read-only `show ip interface brief` command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

## 3. Ansible and configuration management

Ansible is an automation tool that can execute tasks across managed devices. It commonly uses inventory files to describe targets and playbooks written in YAML to define tasks. Network modules or supported connection plugins can issue commands and apply configuration.

A simplified playbook concept:

```yaml
- name: Collect read-only facts from lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Show version
      cisco.ios.ios_command:
        commands:
          - show version
```

This is an illustrative example. It requires the relevant Ansible collection, inventory, credentials and connection settings. Start with read-only commands. Review outputs before considering configuration changes.

## 4. Cisco CLI / useful commands

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

**A quick reminder:** Read the command before running it. Some commands only display information; others change a device. Practise configuration commands in Packet Tracer, an isolated lab or equipment you have explicit permission to change.

## 5. Practical Lab 38 — Ansible for Network Operations

Now let's put the idea into practice.

Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls.

## 6. What can go wrong?

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

When troubleshooting, don't jump straight to changing settings. First identify the symptom, work out how many devices are affected, collect evidence, form a hypothesis and test it safely. Then verify whether the problem is actually resolved.

## 7. Knowledge check — Lesson 38

Try answering these before opening the explanations. The point is to test whether you can explain the idea, not whether you can recognise a sentence you just read.

### Question 1

What is Ansible commonly used for?

<details><summary>Reveal answer and explanation</summary>

Repeatable automation/configuration management across devices.

</details>

### Question 2

What is Infrastructure as Code?

<details><summary>Reveal answer and explanation</summary>

Describing desired infrastructure in machine-readable, version-controlled definitions.

</details>

### Question 3

What is the main purpose of Ansible for Network Operations?

<details><summary>Reveal answer and explanation</summary>

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab.

</details>

### Question 4

Which commands or configuration evidence help you verify Ansible for Network Operations?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

Example conceptual playbook
```yaml
- name: Inspect lab switches
  hosts: lab_switches
  gather_facts: false
  tasks:
    - name: Read interface summary
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
      register: result
    - name: Display result
      debug:
        var: result.stdout_lines
```
Requires a configured inventory, collection and lab connection.

</details>

### Question 5

A fault occurs while working with Ansible for Network Operations. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

</details>

## 8. Your internship challenge

The next time you have an opportunity to observe an approved network diagram or read-only device output, look for one real example of **Ansible for Network Operations**.

Write down what you expected to see, what the available evidence actually shows, and which read-only command or diagram detail helped you understand it. Do not make production or OT configuration changes as part of this exercise.

## Python networking connection

This lesson extends your Python track. Understand the Ansible workflow first; use Python for custom parsing, validation and small tools around it.

## Recommended video

**David Bombal — Python for Network Engineers playlist / Ansible network automation search**  
[Watch or find the recommended lesson](<https://www.youtube.com/results?search_query=Ansible+network+automation+Cisco+devices+beginner>)

Watch this after the lesson. Pause when the instructor demonstrates an important step and try to explain what should happen before continuing.

## YouTube teaching script

[INTRO — camera on]

Welcome back to my CCNA study path. Today we are learning **Ansible for Network Operations**.

Ansible executes repeatable tasks against managed devices using an inventory and playbooks. The v2.0 objective specifically names using Ansible to execute commands.

The core idea is this: Ansible is agentless for many network workflows and typically connects over SSH or device APIs. An inventory identifies managed devices and groups. A playbook describes tasks. Network modules can gather facts, run operational commands or apply configuration. Use variables and templates to reduce duplication. In a safe workflow, collect facts first, validate output, review proposed changes and only then execute approved changes.

[DEMO — show the diagram and worked example]

Let's make that practical. A playbook runs a read-only show ip interface brief command against a group of lab switches, saves output and produces an inventory report. This is a safe first task before configuration automation.

For the lab, I'll follow this exercise: Build a local inventory file containing only simulator/lab devices. Run a read-only command playbook. Save the output and explain what the task did. Do not point a playbook at workplace switches without explicit authorisation and change controls. If something fails, I'll gather evidence before making changes: Connection failure: verify SSH, credentials, host key handling, network reachability and platform support. Syntax failure: validate YAML indentation and module name. Partial execution: inspect per-host results; do not rerun blindly if a task changes state.

The goal is not to memorise one command and hope for the best. I need to understand what the network should do, what output would prove it, and what a fault would look like.

[RECAP — camera on]

Explain an Ansible inventory/playbook and use it to execute a read-only command in a lab. If I can explain that in my own words and demonstrate it in a safe lab, I am ready to move on. If not, I revise the weak part instead of pretending the lesson magically entered my brain.

## Before you move on

- [ ] I can explain the main idea without reading the lesson.
- [ ] I can interpret the worked example.
- [ ] I completed the practical lab in a simulator or authorised environment.
- [ ] I know which evidence or commands help verify the result.
- [ ] I answered the knowledge check and understand any mistakes.

**Competency rule:** Reading the lesson is not the same as mastering it. Mark this topic *Competent* only when you can explain it, apply it and troubleshoot a basic fault.

**Next lesson:** Continue to the next topic in the learning path when you can demonstrate the objectives above.

---

*CCNA 200-301 v2.0 · Lesson 38 · Practical learning, from beginner to exam-ready.*

---

## Jeremy’s IT Lab companion

- **Course days:** Day 63
- **Related lecture(s):** Ansible, Puppet and Chef; Terraform supplement
- **Related lab(s):** No dedicated Ansible lab is listed in the published course outline
- **Alignment:** Partial match

Jeremy’s automation lesson is the conceptual match. PacketPath WB-38 is the practical Ansible companion; it is marked lab-adjacent because the workbook focuses on safe, read-only practice and may need a supported lab target.

Use [Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna) to locate the listed day. The PacketPath workbook for this lesson remains your independent build-and-troubleshoot task.
