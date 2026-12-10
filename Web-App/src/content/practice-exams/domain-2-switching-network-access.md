# Domain 25% — Switching and Network Access

60 questions. Try each before revealing the answer.

### Question 1

Should PortFast be used on a switch-to-switch trunk?

<details><summary>Reveal answer and explanation</summary>

No; it is intended for edge ports connected to end devices.

*(from Lesson 20 knowledge check)*

</details>

### Question 2

Which commands or configuration evidence help you verify Spanning Tree and Rapid PVST+ Fundamentals?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show spanning-tree
show spanning-tree vlan 10
show spanning-tree summary
show spanning-tree root
```

*(from Lesson 19 knowledge check)*

</details>

### Question 3

What does a VLAN divide?

<details><summary>Reveal answer and explanation</summary>

A switched Layer 2 network into separate broadcast domains.

*(from Lesson 14 knowledge check)*

</details>

### Question 4

CDP shows a neighbour switch's platform as a 10-year-old EOL model that was supposedly replaced last year according to documentation. What should you do?

<details><summary>Reveal answer and explanation</summary>

Treat the CDP output as more current and accurate than the stale written documentation, update the documentation to match reality, and investigate why the replacement never happened or was recorded incorrectly.

*(new practice question)*

</details>

### Question 5

A switch's MAC address table shows the same MAC address learned on two different ports within seconds of each other. What does this typically indicate?

<details><summary>Reveal answer and explanation</summary>

A possible loop or a device that physically moved between ports — 'MAC flapping' is a classic symptom either of a Layer 2 loop (often alongside high CPU and broadcast storms) or legitimately fast device relocation; it's worth investigating rather than ignoring.

*(new practice question)*

</details>

### Question 6

Name two endpoint settings that can cause failed inter-VLAN connectivity.

<details><summary>Reveal answer and explanation</summary>

Wrong IP/mask or incorrect default gateway.

*(from Lesson 16 knowledge check)*

</details>

### Question 7

A desktop, an IP phone and a wireless AP all need VLAN assignments on the same access switch. Which of the three typically needs both a voice VLAN and a data VLAN configured on its single switch port?

<details><summary>Reveal answer and explanation</summary>

The IP phone port, when a PC is daisy-chained behind the phone: the phone itself tags its voice traffic into the voice VLAN while passing the PC's untagged traffic through in the access (data) VLAN on the same physical port.

*(new practice question)*

</details>

### Question 8

Which commands or configuration evidence help you verify Layer 2 and Layer 3 Troubleshooting Workflow?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show interfaces status
show interfaces counters errors
show vlan brief
show interfaces trunk
show mac address-table dynamic
show ip arp
show ip route
show logging
ping <destination>
traceroute <destination>
```

*(from Lesson 21 knowledge check)*

</details>

### Question 9

Can active and passive form a channel?

<details><summary>Reveal answer and explanation</summary>

Yes.

*(from Lesson 17 knowledge check)*

</details>

### Question 10

What is Root Guard designed to prevent?

<details><summary>Reveal answer and explanation</summary>

A superior BPDU on a protected port causing an unexpected root bridge change.

*(from Lesson 20 knowledge check)*

</details>

### Question 11

What is the main purpose of Spanning Tree and Rapid PVST+ Fundamentals?

<details><summary>Reveal answer and explanation</summary>

Explain why STP exists and identify root bridge, root port and designated/alternate port roles in Rapid PVST+.

*(from Lesson 19 knowledge check)*

</details>

### Question 12

Why does traffic between VLANs require Layer 3 routing?

<details><summary>Reveal answer and explanation</summary>

VLANs are separate Layer 2 broadcast domains and normally separate IP subnets.

*(from Lesson 16 knowledge check)*

</details>

### Question 13

What command shows trunk status?

<details><summary>Reveal answer and explanation</summary>

`show interfaces trunk`.

*(from Lesson 15 knowledge check)*

</details>

### Question 14

What is an access port normally used for?

<details><summary>Reveal answer and explanation</summary>

Connecting an endpoint to a single data VLAN, with possible voice VLAN support.

*(from Lesson 14 knowledge check)*

</details>

### Question 15

Which port type must be used between two switches if hosts in three different VLANs on each switch need to reach their counterparts on the other switch?

<details><summary>Reveal answer and explanation</summary>

An 802.1Q trunk port, carrying all three VLANs tagged across the single physical link between the switches.

*(new practice question)*

</details>

### Question 16

What problem does STP prevent?

<details><summary>Reveal answer and explanation</summary>

Layer 2 loops and their effects.

*(from Lesson 19 knowledge check)*

</details>

### Question 17

How is the root bridge elected?

<details><summary>Reveal answer and explanation</summary>

Lowest Bridge ID; priority first, then MAC address if needed.

*(from Lesson 19 knowledge check)*

</details>

### Question 18

Which commands or configuration evidence help you verify CDP, LLDP and Network Documentation Validation?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

*(from Lesson 18 knowledge check)*

</details>

### Question 19

A fault occurs while working with CDP, LLDP and Network Documentation Validation. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

No neighbour entry may mean the protocol is disabled, unsupported or filtered, the link is down, or the peer does not advertise. A mismatch may indicate stale documentation, a patching change or a naming convention issue. Verify before updating records.

*(from Lesson 18 knowledge check)*

</details>

### Question 20

Which commands or configuration evidence help you verify PortFast, BPDU Guard, Root Guard and Loop Guard?

<details><summary>Reveal answer and explanation</summary>

Use these in the lesson lab:

```text
show spanning-tree interface gigabitEthernet 1/0/10 detail
show errdisable recovery
show logging
configure terminal
interface gigabitEthernet 1/0/10
spanning-tree portfast
spanning-tree bpduguard enable
```
Use only on an appropriate lab edge port.

*(from Lesson 20 knowledge check)*

</details>

### Question 21

Can two different VLANs communicate directly at Layer 2?

<details><summary>Reveal answer and explanation</summary>

No; inter-VLAN communication requires Layer 3 routing.

*(from Lesson 14 knowledge check)*

</details>

### Question 22

A fault occurs while working with Spanning Tree and Rapid PVST+ Fundamentals. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Unexpected root bridge: check priority and bridge ID. Blocked port: understand whether it is a normal loop-prevention result. Repeated topology changes: inspect edge connections, link stability and STP events.

*(from Lesson 19 knowledge check)*

</details>

### Question 23

Name two settings that should match across members.

<details><summary>Reveal answer and explanation</summary>

Examples: speed, duplex, switchport mode, VLAN, allowed VLAN list or native VLAN.

*(from Lesson 17 knowledge check)*

</details>

### Question 24

What does 802.1Q add to most trunked Ethernet frames?

<details><summary>Reveal answer and explanation</summary>

A VLAN tag identifying the VLAN (and priority information).

*(from Lesson 15 knowledge check)*

</details>

### Question 25

What does BPDU Guard protect against?

<details><summary>Reveal answer and explanation</summary>

Unexpected BPDUs on a protected edge port.

*(from Lesson 20 knowledge check)*

</details>

### Question 26

Which show command would most directly confirm whether a neighbouring device is a Cisco switch, a non-Cisco switch, or an IP phone, including its exact model and software version?

<details><summary>Reveal answer and explanation</summary>

`show cdp neighbors detail` (for Cisco devices) or `show lldp neighbors detail` (works across vendors) — both report the neighbour's platform, including model and version, not just that something is connected.

*(new practice question)*

</details>

### Question 27

Can passive and passive initiate a channel?

<details><summary>Reveal answer and explanation</summary>

No.

*(from Lesson 17 knowledge check)*

</details>

### Question 28

What is the native VLAN?

<details><summary>Reveal answer and explanation</summary>

The VLAN whose frames are sent untagged on a typical 802.1Q trunk.

*(from Lesson 15 knowledge check)*

</details>

### Question 29

A port configured with PortFast immediately starts forwarding traffic when a device is plugged in, skipping the usual STP delay. What risk does this introduce if the port is accidentally connected to another switch instead of an end host?

<details><summary>Reveal answer and explanation</summary>

It could immediately introduce a Layer 2 loop without STP's normal safety delay to detect it — this is exactly why PortFast should be paired with BPDU Guard, which shuts the port down the instant it detects a BPDU, catching this exact mistake.

*(new practice question)*

</details>

### Question 30

A fault occurs while working with Layer 2 and Layer 3 Troubleshooting Workflow. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

Do not change multiple things at once. Capture the pre-change state. Verify both the failing path and unaffected paths after the correction. In live OT environments, use read-only evidence unless a change is explicitly approved.

*(from Lesson 21 knowledge check)*

</details>

### Question 31

A technician runs `show spanning-tree vlan 10` and sees their own access switch listed as the root bridge, which was not intended. What is the most likely cause and the fix?

<details><summary>Reveal answer and explanation</summary>

The switch's default or previously-configured bridge priority happened to be lower than the intended core switch's priority — fix by lowering the intended root's priority (e.g. to 4096 or 8192) so it wins the election instead.

*(new practice question)*

</details>

### Question 32

Which command displays the routing table?

<details><summary>Reveal answer and explanation</summary>

`show ip route`.

*(from Lesson 16 knowledge check)*

</details>

### Question 33

A fault occurs while working with PortFast, BPDU Guard, Root Guard and Loop Guard. What should you investigate first?

<details><summary>Reveal answer and explanation</summary>

BPDU Guard err-disables when a BPDU is received on a protected port. Verify the connected device and event log before recovery. Do not disable protection just to clear an alert; correct the topology first.

*(from Lesson 20 knowledge check)*

</details>

### Question 34

A switch's `show interfaces gi0/3` output shows the interface status as 'up' but the line protocol as 'down'. What layer does this point to a problem at?

<details><summary>Reveal answer and explanation</summary>

Layer 2 — the physical layer (up) is fine, but something above it (commonly encapsulation mismatch, or on serial/WAN links a Layer 2 keepalive/protocol issue) is preventing the line protocol from coming up.

*(new practice question)*

</details>

### Question 35

A client can ping a public IP but cannot open a site by name. Which service should you investigate?

<details><summary>Reveal answer and explanation</summary>

DNS.

*(from Lesson 21 knowledge check)*

</details>

### Question 36

What does `ip routing` enable on a multilayer switch?

<details><summary>Reveal answer and explanation</summary>

IPv4 routing between Layer 3 interfaces on supported platforms.

*(from Lesson 16 knowledge check)*

</details>

### Question 37

Which command summarises the channel?

<details><summary>Reveal answer and explanation</summary>

`show etherchannel summary`.

*(from Lesson 17 knowledge check)*

</details>

### Question 38

Two switches are connected with 4 physical links intended to form one EtherChannel, but `show etherchannel summary` shows all 4 in 'independent' (I) state. What two things should you check first?

<details><summary>Reveal answer and explanation</summary>

That `channel-group` is configured consistently across all 4 member interfaces, and that the LACP (or PAgP) modes on both switches are compatible (e.g. active/active, not active on one side and on/static on the other).

*(new practice question)*

</details>

### Question 39

Name two causes of a VLAN failing across a trunk.

<details><summary>Reveal answer and explanation</summary>

VLAN not allowed, native VLAN mismatch, VLAN absent/inactive, or STP not forwarding.

*(from Lesson 15 knowledge check)*

</details>

### Question 40

An administrator wants to guarantee that a particular access-layer switch can never become the root bridge, even if someone misconfigures its priority. What feature enforces this on the ports connecting it to the rest of the network?

<details><summary>Reveal answer and explanation</summary>

Root Guard, configured on the distribution/core-facing ports — it puts a port into a root-inconsistent state if it ever receives a superior BPDU that would make the attached switch the root, rather than allowing the election to proceed.

*(new practice question)*

</details>

### Question 41

What is a root port?

<details><summary>Reveal answer and explanation</summary>

The best path from a non-root switch toward the root bridge.

*(from Lesson 19 knowledge check)*

</details>

### Question 42

What does EtherChannel bundle?

<details><summary>Reveal answer and explanation</summary>

Multiple physical links into one logical port-channel.

*(from Lesson 17 knowledge check)*

</details>

### Question 43

What is the main purpose of CDP, LLDP and Network Documentation Validation?

<details><summary>Reveal answer and explanation</summary>

Use CDP/LLDP output to validate a directly connected link and improve a network diagram.

*(from Lesson 18 knowledge check)*

</details>

### Question 44

Why use a trunk?

<details><summary>Reveal answer and explanation</summary>

To carry multiple VLANs over one link between network devices.

*(from Lesson 15 knowledge check)*

</details>

### Question 45

A LACP EtherChannel between two switches has one member interface configured for 1 Gbps and the other for 100 Mbps. What happens?

<details><summary>Reveal answer and explanation</summary>

The bundle will not form correctly (or the mismatched port will be suspended) — EtherChannel member interfaces must match in speed and duplex, among other parameters, for the bundle to come up correctly.

*(new practice question)*

</details>

### Question 46

Is an SVI a physical port?

<details><summary>Reveal answer and explanation</summary>

No, it is a logical Layer 3 interface associated with a VLAN.

*(from Lesson 14 knowledge check)*

</details>

### Question 47

Which LACP mode initiates negotiation?

<details><summary>Reveal answer and explanation</summary>

Active.

*(from Lesson 17 knowledge check)*

</details>

### Question 48

What is router-on-a-stick?

<details><summary>Reveal answer and explanation</summary>

Routing multiple VLANs using router subinterfaces over one trunk link.

*(from Lesson 16 knowledge check)*

</details>

### Question 49

What is the main purpose of Layer 2 and Layer 3 Troubleshooting Workflow?

<details><summary>Reveal answer and explanation</summary>

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence.

*(from Lesson 21 knowledge check)*

</details>

### Question 50

Which command verifies VLAN membership?

<details><summary>Reveal answer and explanation</summary>

`show vlan brief`.

*(from Lesson 14 knowledge check)*

</details>

### Question 51

What does PoE provide?

<details><summary>Reveal answer and explanation</summary>

Electrical power over Ethernet to compatible endpoints.

*(from Lesson 14 knowledge check)*

</details>

### Question 52

A new switch-to-router link needs to carry only VLAN 10 traffic, with the router having one Layer 3 interface for that VLAN. What port type is appropriate, and why not a trunk?

<details><summary>Reveal answer and explanation</summary>

An access port in VLAN 10 on the switch side, connected to a regular routed interface on the router — a trunk is unnecessary overhead when only one VLAN needs to cross the link; trunks are for links carrying more than one VLAN.

*(new practice question)*

</details>

### Question 53

What is an SVI?

<details><summary>Reveal answer and explanation</summary>

A logical Layer 3 interface associated with a VLAN.

*(from Lesson 16 knowledge check)*

</details>

### Question 54

What is the main purpose of PortFast, BPDU Guard, Root Guard and Loop Guard?

<details><summary>Reveal answer and explanation</summary>

Choose the correct STP protection feature for an edge port, root-inconsistent risk or unidirectional link failure.

*(from Lesson 20 knowledge check)*

</details>

### Question 55

What is the difference between CDP and LLDP?

<details><summary>Reveal answer and explanation</summary>

CDP is Cisco proprietary; LLDP is an open standard.

*(from Lesson 18 knowledge check)*

</details>

### Question 56

A switch port configured as a trunk has an allowed VLAN list of 10,20,30 but a connected switch's trunk allows 10,20 only. What symptom results for VLAN 30 traffic specifically?

<details><summary>Reveal answer and explanation</summary>

VLAN 30 traffic will not pass across that trunk at all, even though VLANs 10 and 20 work fine — each VLAN not present on both ends' allowed list is effectively blocked on that link regardless of the other, working VLANs.

*(new practice question)*

</details>

### Question 57

A voice VLAN is configured on a switch port, but the IP phone connected to it never tags its traffic and instead sends everything untagged in the data VLAN. What is most likely missing?

<details><summary>Reveal answer and explanation</summary>

The `switchport voice vlan <id>` command itself (or the phone isn't CDP/LLDP-MED-capable and isn't receiving the voice VLAN assignment it needs from the switch to know to tag its traffic).

*(new practice question)*

</details>

### Question 58

A host in one VLAN cannot reach another VLAN. Name four items to verify.

<details><summary>Reveal answer and explanation</summary>

Host IP/mask, VLAN assignment, default gateway, SVI state/routing, ACL/policy and return path.

*(from Lesson 21 knowledge check)*

</details>

### Question 59

A trunk is up but VLAN 20 does not pass. Name three possible causes.

<details><summary>Reveal answer and explanation</summary>

VLAN missing/inactive, not allowed on trunk, native VLAN mismatch, STP not forwarding.

*(from Lesson 21 knowledge check)*

</details>

### Question 60

A switch stack member is removed and a previously-blocked redundant link starts forwarding within a couple of seconds, with no dropped pings. What STP feature is most likely enabling this fast convergence?

<details><summary>Reveal answer and explanation</summary>

Rapid PVST+ (802.1w), which replaced the older, slower 802.1d spanning tree's 30-50 second convergence with sub-second to a few-second convergence through proposal/agreement handshakes.

*(new practice question)*

</details>
