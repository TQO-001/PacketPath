# Lab 22 — Read a routing table under competing routes

> Companion workbook for [Routing Tables Longest Prefix Match And Route Selection](../lessons/CCNA-22-routing-tables-longest-prefix-match-and-route-selection.md). Read that lesson first.

## Topology

```
    [R1]---[R2]---[Server 10.1.2.0/24]
      \___[R3 default route]___/
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 | multiple routes to 10.1.2.0/24 via different sources | — |

## Build it

- [ ] Configure R1 with a static route to 10.1.2.0/24, an OSPF-learned route to the same prefix with a less specific summary, and a default route.
- [ ] Compare administrative distances of each source as they appear in `show ip route`.
- [ ] Change the static route's metric/AD to force it to lose to OSPF, then reverse it.

## Verify it

- [ ] `show ip route 10.1.2.0` — expect the most specific prefix match to win regardless of AD when prefix lengths differ, and the lowest AD to win only when prefix lengths are equal.
- [ ] `show ip route` — identify the `S`, `O`, `C` and `S*` codes and match each to its source.

## Troubleshooting challenge

**Symptom:** A static route you expect to be used is never installed in the table.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check whether a more specific (longer prefix) dynamic route exists for the same destination — longest prefix match beats administrative distance when the prefixes aren't the same length.

</details>

## Stretch goal

Add a floating static route with a high AD as backup and fail the primary path to confirm it takes over.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 11 and 24
- **Related lecture(s):** Routing Fundamentals & Static Routing; Dynamic Routing
- **Related lab(s):** Configuring Static Routes (Day 11); Floating Static Routes (Day 24)
- **Alignment:** Partial match

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
