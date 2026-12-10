# Lab 25 — Form OSPFv3 neighbours for IPv6

> Companion workbook for [Ospfv3 Single Area Routing For Ipv6](../lessons/CCNA-25-ospfv3-single-area-routing-for-ipv6.md). Read that lesson first.

## Topology

```
    [R1]--2001:db8:1::/64--[R2]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| R1 Gi0/0 | 2001:db8:1::1/64, ospfv3 area 0 | — |
| R2 Gi0/0 | 2001:db8:1::2/64, ospfv3 area 0 | — |

## Build it

- [ ] Enable `ipv6 unicast-routing` and create an OSPFv3 process with an explicit router-id on both routers.
- [ ] Enable OSPFv3 directly on each interface with `ipv6 ospf <process> area 0`.
- [ ] Verify neighbour adjacency forms and the IPv6 routing table is populated.
- [ ] Remove the router-id from one router (if no IPv4 address exists anywhere on it) and observe OSPFv3 fail to fully start.

## Verify it

- [ ] `show ipv6 ospf neighbor` — expect the neighbour's link-local address and a FULL state.
- [ ] `show ipv6 route ospf` — expect routes learned from the other router appear.

## Troubleshooting challenge

**Symptom:** OSPFv3 won't start on a router with no IPv4 address configured anywhere.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

OSPFv3 still needs a 32-bit router ID even though it's routing IPv6 — set one manually with `router-id` under the OSPFv3 process when no IPv4 address exists to derive it from.

</details>

## Stretch goal

Add a second link between the same two routers and observe that OSPFv3, like OSPFv2, treats it as a separate adjacency unless deliberately bundled.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Days 26–28
- **Related lecture(s):** OSPF (Parts 1–3)
- **Related lab(s):** No dedicated OSPFv3 lab is listed in the published course outline
- **Alignment:** Partial match / important gap

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
