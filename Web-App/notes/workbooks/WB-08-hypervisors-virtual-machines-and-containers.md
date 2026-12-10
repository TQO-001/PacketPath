# Lab 08 — Compare a VM and a container conceptually

> Companion workbook for [Hypervisors Virtual Machines And Containers](../lessons/CCNA-08-hypervisors-virtual-machines-and-containers.md). Read that lesson first.

## Topology

```
    Host A: Hypervisor -> [VM1: OS+App] [VM2: OS+App]
    Host B: Host OS -> Container engine -> [App A] [App B]
```

## Addressing / device table

| Device / interface | Address | Gateway / note |
|---|---|---|
| VM1 | Own OS + own IP | — |
| Container A | Shares host kernel, own IP (bridge/NAT) | — |

## Build it

- [ ] In Packet Tracer (or on paper if VM nodes aren't available), diagram Host A running a hypervisor with two VMs, each with its own OS and IP address.
- [ ] Diagram Host B running a container engine on a single host OS, with two containers sharing that kernel.
- [ ] For each VM and container, note what would need to change if you wanted to give it a VLAN of its own.

## Verify it

- [ ] Explain in your own words why a VM needs its own virtual NIC and MAC address but a container, by default, often shares the host's networking namespace or uses a lightweight virtual bridge.
- [ ] List one operational advantage and one limitation of containers compared to VMs for network-facing services.

## Troubleshooting challenge

**Symptom:** A container unexpectedly can't be given its own distinct Layer 2 identity the way a VM can.

<details><summary>Reveal the likely cause (try diagnosing it yourself first)</summary>

By default, containers share the host's kernel and often its network stack; giving a container its own MAC/IP typically needs an explicit virtual network (e.g. a bridge network) rather than being automatic the way a VM's virtual NIC is.

</details>

## Stretch goal

Research (outside the lab) how a vSwitch trunk port on a hypervisor host would need to be configured if VM1 and VM2 sit in different VLANs.

## Before you move on

- [ ] I built the topology from the addressing table alone, without copying commands from the lesson.
- [ ] Every verification step above matched what I expected, or I understood why it didn't.
- [ ] I diagnosed the troubleshooting challenge before revealing the answer.
- [ ] I completed (or attempted) the stretch goal.

---

## Jeremy’s IT Lab companion

- **Course days:** Day 54
- **Related lecture(s):** Virtualization & Cloud; Containers; VRF
- **Related lab(s):** Oracle VirtualBox
- **Alignment:** Strong match for VM basics; partial for containers

Suggested order: watch the related Jeremy demonstration first when it is available, close the video, then complete this PacketPath workbook independently from a blank or reset lab. Where no direct Jeremy lab is listed, this workbook is the primary hands-on exercise for the topic.

[Jeremy’s official CCNA course outline](https://courses.jeremysitlab.com/p/ccna)
