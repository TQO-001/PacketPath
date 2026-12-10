# Lab 39 — Write a safe AI-assisted troubleshooting prompt

> Companion workbook for [Ai And Agentic Ai In Network Operations](../lessons/CCNA-39-ai-and-agentic-ai-in-network-operations.md). Read that lesson first.

## Topology

```
    [You]---prompt---[AI assistant]---suggested read-only commands---[You verify on real device]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Redacted sample | show interfaces output with rising CRC errors, hostnames/IPs removed | — |

## Build it

- [ ] Take a real or fictional `show interfaces` output and redact any hostname, IP address or other identifying detail.
- [ ] Write a vague prompt (e.g. 'why is my network slow?') and note how unhelpful or generic the response is likely to be.
- [ ] Rewrite the prompt specifying persona ('act as a network troubleshooting assistant'), the redacted data, an explicit instruction not to suggest configuration changes, and a required output format (e.g. a table of evidence → likely cause → verification command).
- [ ] Compare the two responses and identify at least two ways the structured prompt produced a more verifiable answer.

## Verify it

- [ ] Your structured prompt should explicitly name all four components: persona, data/context (with its classification stated), instructions/task, and output format.
- [ ] Your final step should be a list of read-only verification commands you would actually run on a real device before acting on any AI suggestion — not a decision to apply a change directly.

## Troubleshooting challenge

**Symptom:** The AI suggests a specific configuration command to fix the issue and you're tempted to paste it straight into the device.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Treat any AI-suggested command as a hypothesis, not a fact — verify it against vendor documentation and live `show` evidence first, and keep a human approval step before any configuration change reaches a real device.

</details>

## Stretch goal

Repeat the exercise with a prompt that asks the AI to summarise a batch of syslog messages by severity and facility, and check whether its summary matches a manual count.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 59 (v1.1-labelled AI/ML supplement)
- **Related lecture(s):** Intro to Network Automation; AI & Machine Learning supplement
- **Related lab(s):** No dedicated agentic-AI lab is listed in the published course outline
- **Alignment:** Partial match / v2.0 gap

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
