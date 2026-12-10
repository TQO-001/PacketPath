# Phase 2 — Lesson 02: Subnetting from Zero

> **Beginner lesson.** This lesson assumes you do not already know subnetting. There is no need to be ashamed of that; subnetting is a learned skill.

## Learning goals

You will learn to answer:
- What network does this device belong to?
- What is the network address?
- What is the broadcast address?
- What is the first usable host address?
- What is the last usable host address?
- How many usable hosts are available?
- Does another device belong to the same subnet?

You will then use Python's `ipaddress` module to automate those calculations.

---

## Part A — Networking concepts

## 1. What is subnetting?

A network contains devices that communicate using IP addresses. Subnetting divides an IP address space into smaller logical networks.

For example, an organisation might use separate subnets for office devices, servers, and industrial equipment.

Subnetting helps organise addressing and supports network design, routing, and separation of broadcast domains (when implemented with appropriate Layer 3 boundaries).

## 2. IPv4 address structure

An IPv4 address has 32 bits, divided into four 8-bit octets.

Example:

```text
192.168.10.25
```

Each octet has a decimal value from 0 through 255.

An 8-bit octet has 256 possible values because:

```text
2 ** 8 = 256
```

The values range from 0 to 255 because counting begins at zero.

## 3. Binary: the two-digit number system

Binary uses only `0` and `1`.

The place values of an 8-bit octet are:

| Bit place | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Example | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

Add the place values where the bit is `1`:

```text
128 + 64 = 192
```

Therefore:

```text
192 = 11000000
```

Another example:

```text
168 = 128 + 32 + 8 = 10101000
```

You do not need to memorise every conversion immediately. Practise the idea and use Python to verify your work.

## 4. Network portion and host portion

An IP address has a network portion and a host portion.

The **network portion** identifies the subnet.

The **host portion** identifies an address within that subnet.

Example:

```text
IP address: 192.168.10.25
Prefix:     /24
```

`/24` means the first 24 bits are network bits. The remaining 8 bits are host bits.

The equivalent subnet mask is:

```text
255.255.255.0
```

## 5. CIDR notation

CIDR notation writes the number of network bits after a slash.

Examples:

| Prefix | Subnet mask |
|---|---|
| `/8` | `255.0.0.0` |
| `/16` | `255.255.0.0` |
| `/24` | `255.255.255.0` |
| `/25` | `255.255.255.128` |
| `/26` | `255.255.255.192` |
| `/27` | `255.255.255.224` |
| `/28` | `255.255.255.240` |
| `/30` | `255.255.255.252` |

A larger prefix means more bits are used for the network and fewer bits remain for hosts.

## 6. Network address

The network address identifies the subnet itself. Its host bits are all zero.

For:

```text
192.168.10.25/24
```

the network address is:

```text
192.168.10.0
```

## 7. Broadcast address

In a typical IPv4 subnet, the broadcast address has all host bits set to one.

For:

```text
192.168.10.25/24
```

the broadcast address is:

```text
192.168.10.255
```

An IPv4 broadcast is intended to reach all hosts on that local subnet.

## 8. Usable host addresses

For a typical IPv4 subnet, the network and broadcast addresses are not assigned to ordinary host devices.

For `192.168.10.0/24`:
- Network address: `192.168.10.0`
- First usable: `192.168.10.1`
- Last usable: `192.168.10.254`
- Broadcast: `192.168.10.255`

## 9. Calculating the number of addresses

IPv4 has 32 bits.

For a `/24` subnet:

```text
Host bits = 32 - 24 = 8
Total addresses = 2 ** 8 = 256
Usable hosts = 256 - 2 = 254
```

The subtraction of two applies to ordinary IPv4 subnets where the network and broadcast addresses are reserved.

## 10. Does another device belong to the same subnet?

Example:

```text
Device A: 192.168.10.25/24
Device B: 192.168.10.100/24
```

Both belong to `192.168.10.0/24`.

But:

```text
Device A: 192.168.10.25/24
Device B: 192.168.11.100/24
```

They belong to different subnets.

Devices in different subnets can still communicate through a router if routing and network policy allow it.

## 11. Subnet block size: a `/26` example

A `/26` mask is:

```text
255.255.255.192
```

In the changing octet, calculate:

```text
256 - 192 = 64
```

The subnet blocks therefore begin every 64 addresses:

| Subnet block | Range |
|---|---|
| 1 | `.0`–`.63` |
| 2 | `.64`–`.127` |
| 3 | `.128`–`.191` |
| 4 | `.192`–`.255` |

For `192.168.10.70/26`, `.70` falls in the `.64`–`.127` block.

Therefore:

| Property | Value |
|---|---|
| Network | `192.168.10.64/26` |
| First usable | `192.168.10.65` |
| Last usable | `192.168.10.126` |
| Broadcast | `192.168.10.127` |
| Total addresses | 64 |
| Usable hosts | 62 |

## 12. Common subnet sizes

| CIDR | Host bits | Total addresses | Usable hosts* |
|---|---:|---:|---:|
| `/24` | 8 | 256 | 254 |
| `/25` | 7 | 128 | 126 |
| `/26` | 6 | 64 | 62 |
| `/27` | 5 | 32 | 30 |
| `/28` | 4 | 16 | 14 |
| `/29` | 3 | 8 | 6 |
| `/30` | 2 | 4 | 2 |

*Traditional usable-host calculation. `/31` point-to-point networks and `/32` host routes are special cases; IPv6 also has different broadcast behaviour.*

---

## Part B — Python implementation

## 13. `ip_address()` versus `ip_network()`

```python
import ipaddress

address = ipaddress.ip_address("192.168.10.25")
network = ipaddress.ip_network("192.168.10.0/24")

print(address)
print(network)
```

- `ip_address()` represents one IP address.
- `ip_network()` represents a network and prefix.

## 14. Creating a network from a host address

Usually `ip_network()` expects the supplied address to be the actual network address.

```python
ipaddress.ip_network("192.168.10.0/24")
```

But a device's address may be `192.168.10.25/24`. Use `strict=False` to calculate the network containing that host:

```python
network = ipaddress.ip_network("192.168.10.25/24", strict=False)
print(network)  # 192.168.10.0/24
```

## 15. Useful network properties

```python
print(network.network_address)
print(network.broadcast_address)
print(network.netmask)
print(network.hostmask)
print(network.num_addresses)
print(network.prefixlen)
```

| Property | Meaning |
|---|---|
| `.network_address` | Network address |
| `.broadcast_address` | Broadcast address |
| `.netmask` | Subnet mask |
| `.hostmask` | Wildcard mask |
| `.num_addresses` | Total addresses |
| `.prefixlen` | CIDR prefix length |

## 16. Getting usable hosts

```python
for host in network.hosts():
    print(host)
```

This yields usable host addresses for the network according to Python's `ipaddress` rules.

To get the first host:

```python
hosts = network.hosts()
first_host = next(hosts)
print(first_host)
```

For ordinary IPv4 networks from `/1` through `/30`, the last usable host is the address immediately before the broadcast address:

```python
last_host = network.broadcast_address - 1
print(last_host)
```

Be aware of `/31` and `/32` special cases. We will handle those explicitly in a later lesson.

## 17. Checking subnet membership

```python
import ipaddress

network = ipaddress.ip_network("192.168.10.0/24")

device_a = ipaddress.ip_address("192.168.10.25")
device_b = ipaddress.ip_address("192.168.10.100")
device_c = ipaddress.ip_address("192.168.11.100")

print(device_a in network)  # True
print(device_b in network)  # True
print(device_c in network)  # False
```

`address in network` is a membership test. It does not check whether a device is powered on or reachable.

## 18. Comparing two host/prefix combinations

```python
network_a = ipaddress.ip_network("192.168.10.25/24", strict=False)
network_b = ipaddress.ip_network("192.168.10.100/24", strict=False)

print(network_a == network_b)  # True
```

`strict=False` converts each host/prefix pair to its containing network before comparison.

---

## Part C — Assignment: Subnet Calculator

## 19. Requirements

Create `subnet_calculator.py`.

The program must:

1. Ask the user for an IP address with CIDR notation, e.g. `192.168.10.70/26`.
2. Create a network object using `ip_network()` and `strict=False`.
3. Display the original IP address.
4. Display the network address.
5. Display the subnet mask.
6. Display the broadcast address.
7. Display the first usable host.
8. Display the last usable host.
9. Display the total number of addresses.
10. Display the number of usable hosts.
11. Display the number of host bits.
12. Handle invalid input using exception handling.

For this exercise, support ordinary IPv4 subnets from `/1` through `/30`. We will cover `/31`, `/32`, and IPv6 separately.

### Useful hint

`ip_interface()` can preserve the host IP while giving you access to its network information:

```python
interface = ipaddress.ip_interface("192.168.10.70/26")

print(interface.ip)
print(interface.network)
```

Do not try to memorise every property. Refer to the table above while writing the program.

## 20. Test cases

Your program should produce these results:

| Input | Network | First usable | Last usable | Usable hosts |
|---|---|---|---|---:|
| `192.168.10.25/24` | `192.168.10.0/24` | `192.168.10.1` | `192.168.10.254` | 254 |
| `192.168.10.70/26` | `192.168.10.64/26` | `192.168.10.65` | `192.168.10.126` | 62 |
| `10.0.0.130/25` | `10.0.0.128/25` | `10.0.0.129` | `10.0.0.254` | 126 |
| `172.16.5.10/28` | `172.16.5.0/28` | `172.16.5.1` | `172.16.5.14` | 14 |

## 21. Knowledge check

1. What does `/24` mean?
2. What is the network address of `192.168.10.70/26`?
3. How many usable hosts are in a traditional `/26`?
4. What does `network.broadcast_address` return?
5. What does `device_ip in network` check?
6. Does belonging to a different subnet automatically mean two devices cannot communicate?

## 22. Lesson progress

- [ ] Understand what subnetting is
- [ ] Understand IPv4 octets and binary
- [ ] Understand network and host portions
- [ ] Understand CIDR and subnet masks
- [ ] Calculate network and broadcast addresses
- [ ] Calculate usable host range and count
- [ ] Understand subnet membership
- [ ] Complete the subnet calculator
- [ ] Test all four cases

**Next lesson:** Network and host identification, including more practice with subnet boundaries and special prefixes.
