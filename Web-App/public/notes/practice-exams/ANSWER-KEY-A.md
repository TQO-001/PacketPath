# Answer key — Mock Exam A

**1.** (Switching and Network Access)

No.

**2.** (IP Routing)

Missing return route, wrong mask/next hop, interface down, ACL/firewall block or remote host issue.

**3.** (Switching and Network Access)

The IP phone port, when a PC is daisy-chained behind the phone: the phone itself tags its voice traffic into the voice VLAN while passing the PC's untagged traffic through in the access (data) VLAN on the same physical port.

**4.** (Network Services and Security)

TACACS+ — it supports per-command authorisation natively (checking every command against policy), whereas RADIUS combines authentication and authorisation into a single response at login and doesn't offer the same granular, per-command control.

**5.** (Network Services and Security)

It reaches the implicit deny at the end.

**6.** (IP Routing)

Mismatched interface types/network types (one configured as point-to-point, the other as broadcast or non-broadcast) or an authentication mismatch can both block progress past INIT even when the more commonly-checked parameters all match.

**7.** (Switching and Network Access)

Layer 2 — the physical layer (up) is fine, but something above it (commonly encapsulation mismatch, or on serial/WAN links a Layer 2 keepalive/protocol issue) is preventing the line protocol from coming up.

**8.** (Network Services and Security)

IP address, MAC address, VLAN and interface binding information.

**9.** (IP Routing)

`/24`, because it is more specific.

**10.** (Network Infrastructure and Connectivity)

IP connectivity can work while name resolution is broken.

**11.** (Network Services and Security)

Who are you?

**12.** (IP Routing)

Configure and verify single-area OSPFv3 and explain router IDs and IPv6 route learning.

**13.** (IP Routing)

`standby <group> preempt` is not actually the cause of a failure to fail over at all — if failover doesn't happen within the expected hold time, check the HSRP hello/hold timers and that the standby router is genuinely healthy and reachable; preempt only affects reclaiming the active role after recovery, not the initial failover speed.

**14.** (Switching and Network Access)

No; it is intended for edge ports connected to end devices.

**15.** (Network Infrastructure and Connectivity)

An 802.1Q trunk: a single access port can only carry one VLAN, so a trunk is required for the vSwitch to tag each VM's traffic with its own VLAN ID as it leaves the host toward the physical switch.

**16.** (Switching and Network Access)

An 802.1Q trunk port, carrying all three VLANs tagged across the single physical link between the switches.

**17.** (Network Infrastructure and Connectivity)

Single-mode fibre: it supports distances well beyond 2 km, and because fibre is not electrically conductive, it avoids ground-potential and electrical-bonding issues that copper would introduce between separate buildings.

**18.** (Switching and Network Access)

The best path from a non-root switch toward the root bridge.

**19.** (IP Routing)

`::/0`.

**20.** (Network Infrastructure and Connectivity)

Explain the difference between a hypervisor, VM, virtual switch and container, and trace a VM’s traffic to a physical uplink.

**21.** (Network Services and Security)

Transfer fails: check SSH reachability, credentials, remote path, write permissions, device clock/certificate policy where relevant, and free storage. A successful copy is not proof the backup is readable; verify it separately.

**22.** (Switching and Network Access)

VLAN 30 traffic will not pass across that trunk at all, even though VLANs 10 and 20 work fine — each VLAN not present on both ends' allowed list is effectively blocked on that link regardless of the other, working VLANs.

**23.** (AI and Network Operations and Management)

Cloud-based management with zero-touch provisioning — devices phone home to a cloud controller/dashboard and pull their configuration automatically, needing no on-site configuration step.

**24.** (Network Infrastructure and Connectivity)

A bridge (or macvlan) network mode that gives the container its own virtual interface and IP, rather than the default mode where containers share the host's network namespace and IP.

**25.** (IP Routing)

It's the candidate default route (the asterisk marks it as the one used for default routing) — the router will send any packet with no more specific match in the table out via 203.0.113.1.

**26.** (AI and Network Operations and Management)

AI can hallucinate commands, misunderstand platform syntax or omit context. Treat output as a hypothesis. Verify against vendor documentation, live evidence and change policy. Keep human approval for configuration changes.

**27.** (Network Infrastructure and Connectivity)

Use these in the lesson lab:

Windows
```powershell
ipconfig /all
route print -6
ping -6 <ipv6-address>
```
Cisco IOS
```text
show ipv6 interface brief
show ipv6 neighbors
show ipv6 route
```

**28.** (Network Infrastructure and Connectivity)

If a command is rejected, check the current mode and interface identifier. If a link remains down after no shutdown, verify the cable, peer state, speed/duplex and hardware. Never paste configuration into a production switch without approval and a rollback plan.

**29.** (Network Services and Security)

Records activity/session information.

**30.** (Switching and Network Access)

A possible loop or a device that physically moved between ports — 'MAC flapping' is a classic symptom either of a Layer 2 loop (often alongside high CPU and broadcast storms) or legitimately fast device relocation; it's worth investigating rather than ignoring.

**31.** (IP Routing)

A floating static route: a static route to the same destination with a higher administrative distance than the primary route, so it only gets installed in the routing table once the primary route disappears.

**32.** (Switching and Network Access)

Routing multiple VLANs using router subinterfaces over one trunk link.

**33.** (Network Infrastructure and Connectivity)

IPv6 Neighbor Discovery (NDP), using ICMPv6.

**34.** (Network Infrastructure and Connectivity)

Assign or correct the default gateway (router) on the laptop — without a default route, the OS has no way to forward traffic destined for any other network, even though local-subnet communication works fine via ARP.

**35.** (IP Routing)

Use these in the lesson lab:

```text
ipv6 unicast-routing
interface gigabitEthernet 0/0
ipv6 address 2001:DB8:12::1/64
ospfv3 10 ipv6 area 0
router ospfv3 10
router-id 1.1.1.1
show ospfv3 neighbor
show ipv6 route ospf
```
Exact syntax can differ by IOS/IOS XE release.

**36.** (Network Infrastructure and Connectivity)

NDP, carried by ICMPv6.

**37.** (Switching and Network Access)

Troubleshoot basic Layer 2/Layer 3 operations using show commands, logs, ping, traceroute and packet-capture evidence.

**38.** (Network Infrastructure and Connectivity)

The source MAC address.

**39.** (AI and Network Operations and Management)

A human approval step — agentic AI proposals should be treated as recommendations to verify against evidence and policy, with a human in the loop approving any actual configuration change before it reaches production.

**40.** (Network Services and Security)

Helps prevent unauthorised DHCP server messages.

**41.** (IP Routing)

No.

**42.** (Network Services and Security)

Use these in the lesson lab:

```text
show file systems
dir flash:
copy running-config startup-config
copy startup-config scp:
copy scp: flash:
```
Exact prompts and file syntax depend on the platform.

**43.** (IP Routing)

Helps reduce adjacency and update overhead on a broadcast multi-access network.

**44.** (IP Routing)

Yes.

**45.** (AI and Network Operations and Management)

Monitoring data may be missing because of ACLs, wrong credentials, version mismatch, OID selection or routing. High polling frequency can add load; monitor deliberately.

**46.** (Network Services and Security)

A fixed one-to-one address mapping.

**47.** (Network Infrastructure and Connectivity)

No. IPv6 uses multicast and other mechanisms instead.

**48.** (Switching and Network Access)

Use these in the lesson lab:

```text
show cdp neighbors
show cdp neighbors detail
show lldp neighbors
show lldp neighbors detail
show lldp interface
```

**49.** (Switching and Network Access)

VLANs are separate Layer 2 broadcast domains and normally separate IP subnets.

**50.** (Switching and Network Access)

Yes.

**51.** (Network Infrastructure and Connectivity)

A 64-bit network prefix.

**52.** (Network Services and Security)

Use these in the lesson lab:

```text
username netadmin secret <lab-secret>
ip domain-name lab.local
crypto key generate rsa modulus 2048
line vty 0 4
login local
transport input ssh
show ip ssh
show aaa servers
```
Use lab credentials only; never put real passwords in notes.

**53.** (Network Infrastructure and Connectivity)

If local subnet communication works but remote communication fails, inspect the gateway and routes. If IP connectivity works but names fail, inspect DNS. If the address is APIPA, investigate DHCP reachability and VLAN/client configuration.

**54.** (AI and Network Operations and Management)

Describe how SNMP managers, agents, MIBs, OIDs, polling and notifications support network operations.

**55.** (Network Infrastructure and Connectivity)

UDP 67 server and UDP 68 client.

**56.** (AI and Network Operations and Management)

Repeatable automation/configuration management across devices.

**57.** (Network Services and Security)

ARP packets, often against trusted DHCP snooping bindings.

**58.** (Network Services and Security)

What are you allowed to do?

**59.** (Switching and Network Access)

Layer 2 loops and their effects.

**60.** (Switching and Network Access)

Rapid PVST+ (802.1w), which replaced the older, slower 802.1d spanning tree's 30-50 second convergence with sub-second to a few-second convergence through proposal/agreement handshakes.
