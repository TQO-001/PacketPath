# Lab 23 — Static, default, host and floating static routes

> Companion workbook for [Ipv4 And Ipv6 Static Routing](../lessons/CCNA-23-ipv4-and-ipv6-static-routing.md). Read that lesson first.

## Topology

```
    [R1]--primary--[R2]--[10.9.0.0/16]
      \--backup(floating)--[R3]--/
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 primary route | ip route 10.9.0.0 255.255.0.0 10.0.0.2 | AD 1 (default) |
| R1 floating route | ip route 10.9.0.0 255.255.0.0 10.0.1.2 200 | AD 200 |

## Build it

- [ ] Configure the primary static route toward R2 with default AD.
- [ ] Configure the floating static route toward R3 with AD 200 so it only activates if the primary disappears.
- [ ] Verify only the primary route appears in the routing table while both links are up.
- [ ] Fail the primary link and verify the floating route takes over automatically.

## Verify it

- [ ] `show ip route 10.9.0.0` with both links up — expect only the AD-1 route listed.
- [ ] `show ip route 10.9.0.0` after failing the primary — expect the AD-200 route now installed.

## Troubleshooting challenge

**Symptom:** The floating static route never activates even after the primary link fails.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

Check that the primary route is actually removed from the table when the link fails (not just physically down but the next-hop genuinely unreachable) — a static route to an interface that's still technically up won't be withdrawn.

</details>

## Stretch goal

Add an IPv6 default route alongside the IPv4 ones and verify both address families route correctly.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 11 and 24
- **Related lecture(s):** Routing Fundamentals & Static Routing; Dynamic Routing
- **Related lab(s):** Configuring Static Routes (Day 11); Troubleshooting Static Routes (Day 11); Floating Static Routes (Day 24)
- **Alignment:** Strong match for IPv4; partial for IPv6

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
