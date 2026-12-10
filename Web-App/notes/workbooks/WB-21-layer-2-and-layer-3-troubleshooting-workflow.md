# Lab 21 — Apply the troubleshooting workflow

> Companion workbook for [Layer 2 And Layer 3 Troubleshooting Workflow](../lessons/CCNA-21-layer-2-and-layer-3-troubleshooting-workflow.md). Read that lesson first.

## Topology

```
    [PC]---[SW1]---[SW2]---[Router]---[Server]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| PC | 192.168.1.50/24 | 192.168.1.1 |
| Server | 192.168.2.50/24 | 192.168.2.1 |

## Build it

- [ ] Build a multi-hop topology with at least one switch, one router and one server on a different subnet from the PC.
- [ ] Introduce exactly one fault of your choice (VLAN mismatch, wrong ACL, bad static route, etc.) without telling yourself what it is in advance — or have someone else inject it.
- [ ] Apply the six-step workflow: define the symptom, scope who is affected, gather evidence with show commands and ping/traceroute, form a hypothesis, test one change, verify and document.

## Verify it

- [ ] `traceroute` from PC to server — expect it to show exactly where the path stops, narrowing the fault to a specific hop.
- [ ] After your fix, repeat every test from the start (not just the one that previously failed) to confirm nothing else broke.

## Troubleshooting challenge

**Symptom:** You fixed the symptom but can't explain why your change worked.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Go back through the workflow and write down the evidence that pointed at the actual cause — a fix that works without an understood cause is likely to reappear or mask a different underlying problem.

</details>

## Stretch goal

Inject two independent faults at once and verify your workflow still isolates each one without cross-contamination.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 2, 6, 9, 11–12 and 20–23
- **Related lecture(s):** Interface, switching, routing and packet-flow troubleshooting topics
- **Related lab(s):** Troubleshooting Static Routes (Day 11); Life of a Packet (Day 12); STP / Rapid STP / EtherChannel labs (Days 20–23)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
