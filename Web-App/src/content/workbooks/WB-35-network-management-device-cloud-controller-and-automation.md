# Lab 35 — Classify a scenario by management approach

> Companion workbook for [Network Management Device Cloud Controller And Automation](../lessons/CCNA-35-network-management-device-cloud-controller-and-automation.md). Read that lesson first.

## Topology

```
    Scenario cards: describe 4 fictional companies with different management needs
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| Company A | 200 branch offices, no on-site IT | — |
| Company B | 1 data centre, dedicated network team | — |
| Company C | campus with an SDN fabric controller | — |
| Company D | wants every change version-controlled and auditable | — |

## Build it

- [ ] Write four short fictional scenario cards (or use the ones in the addressing column) describing different organisations and their constraints.
- [ ] For each, decide which management approach (device-based, cloud-based, controller-based, automation-based/IaC) fits best and justify it in two sentences.
- [ ] Identify the single biggest risk of your chosen approach for each scenario.
- [ ] Swap scenarios with a study partner (or revisit your own after a day) and see if you reach the same conclusion.

## Verify it

- [ ] Your justification for each scenario should reference a specific constraint in the scenario (scale, staffing, auditability, existing infrastructure), not just restate the definition of the approach.
- [ ] For at least one scenario, explain what would change if a key constraint were removed (e.g. Company A suddenly has on-site IT at every branch).

## Troubleshooting challenge

**Symptom:** You default to recommending automation/IaC for every scenario.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Automation isn't always right for a small, simple, low-change-frequency network — match the approach to the scale and change frequency described, not to which approach sounds most advanced.

</details>

## Stretch goal

Write a fifth scenario yourself that deliberately fits controller-based management better than any of the other three options, and defend why.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 52, 54 and 59–63
- **Related lecture(s):** LAN Architectures; Virtualization & Cloud; Automation; SDN; Ansible and related tools
- **Related lab(s):** Oracle VirtualBox (Day 54)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
