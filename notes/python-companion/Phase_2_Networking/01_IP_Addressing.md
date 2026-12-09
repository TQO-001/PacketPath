# Phase 2 — Lesson 01: IP Addressing and the IP Analyser

**Status:** Core exercise completed in the chat.

## Learning goals

By the end of this lesson, you should be able to:
- use Python's built-in `ipaddress` module
- create IPv4 and IPv6 address objects
- validate user-supplied IP addresses
- handle invalid input
- inspect common address properties
- build a small interactive IP analyser

## 1. Why automate IP address checks?

Network engineers regularly handle device inventories. An inventory might contain hundreds of addresses. Some may be mistyped, and manual validation is slow.

Python can validate an address and tell us useful information about it.

## 2. Import `ipaddress`

```python
import ipaddress

address = ipaddress.ip_address("192.168.10.1")

print(address)
print(type(address))
```

Output:

```text
192.168.10.1
<class 'ipaddress.IPv4Address'>
```

`ip_address()` creates an IP address object. Python understands that it represents an IP address, rather than merely text.

## 3. Invalid addresses

```python
import ipaddress

address = ipaddress.ip_address("192.168.10.256")
```

This raises `ValueError`, because an IPv4 octet cannot be greater than 255.

Handle it with `try/except`:

```python
import ipaddress

address = input("Enter an IP address: ")

try:
    ip = ipaddress.ip_address(address)
    print(f"Valid IP address: {ip}")
except ValueError:
    print("Invalid IP address!")
```

## 4. IPv4 and IPv6

IPv4 uses 32 bits and is commonly written as four decimal octets, for example `192.168.1.1`.

IPv6 uses 128 bits and is commonly written in hexadecimal groups, for example `2001:db8::1`.

```python
import ipaddress

ipv4 = ipaddress.ip_address("192.168.1.1")
ipv6 = ipaddress.ip_address("2001:db8::1")

print(ipv4.version)  # 4
print(ipv6.version)  # 6
```

## 5. Useful address properties

```python
import ipaddress

ip = ipaddress.ip_address("192.168.1.10")

print("Address:", ip)
print("Version:", ip.version)
print("Private:", ip.is_private)
print("Loopback:", ip.is_loopback)
print("Multicast:", ip.is_multicast)
print("Global:", ip.is_global)
```

Common properties:

| Property | Meaning |
|---|---|
| `.version` | 4 for IPv4, 6 for IPv6 |
| `.is_private` | Python's private-address classification |
| `.is_loopback` | Whether the address is loopback |
| `.is_multicast` | Whether the address is multicast |
| `.is_global` | Whether Python classifies it as globally reachable |

These classifications do **not** prove that an address is reachable, configured, or safe. Reachability requires actual network testing.

## 6. Your completed exercise — IP Address Analyser

The assigned requirements were:
1. Ask for an IP address.
2. Validate it.
3. Identify IPv4 or IPv6.
4. Determine private status.
5. Determine loopback status.
6. Determine multicast status.
7. Display the information clearly.
8. Handle invalid addresses without crashing.

You completed these requirements and added a loop, `q`/`quit` exit commands, reusable formatting functions, and structured output.

Your submitted implementation:

```python
import ipaddress
import sys

dash = lambda num=8, char="-": print(char * 4 * num)

def title(name):
    dash(num=16, char="=")
    print(" " * 8, name)
    dash(num=16, char="=")

title("IP Address Analyser")

while True:
    address = input("Please enter a valid IP Address: ")
    if address.lower() in ("q", "quit"):
        sys.exit()

    try:
        ip = ipaddress.ip_address(address)
        fields = [
            ("Address:", str(ip)),
            ("Version:", f"IPv{ip.version}"),
            ("Private:", str(ip.is_private)),
            ("Loopback:", str(ip.is_loopback)),
            ("Multicast:", str(ip.is_multicast)),
        ]

        print("\\nIP ADDRESS INFORMATION")
        dash()
        for label, value in fields:
            print(f"{label:<12} {value}")
    except ValueError:
        print("Invalid IP address!")
    finally:
        dash(num=16, char="=")
```

### Important review note: `finally` and `quit`

Your program checks for `q` or `quit` **before** entering the `try` block. Therefore, `sys.exit()` occurs before that `try/finally` is entered, and its `finally` block does not print another separator. Your observation was correct.

## Optional improvement — regular function instead of lambda

Your `dash` lambda works. A regular function may be easier to read and extend:

```python
def dash(num=8, char="-"):
    print(char * 4 * num)
```

This is an optional style improvement, not a requirement you failed.

## Exercise status

- [x] IP address validation
- [x] IPv4/IPv6 identification
- [x] Address properties
- [x] Exception handling
- [x] Interactive repeated input
- [x] Quit command
- [x] Formatted output

**Lesson 01 is complete.** No additional modifications are required to receive credit.

## Knowledge check

1. Which module handles IP address objects?
2. What does `ipaddress.ip_address()` return?
3. What exception is raised for invalid address input?
4. What does `.version` return for IPv6?
5. Does `.is_global` prove that an address is reachable?

## Next lesson

[Lesson 02 — Subnetting from Zero](02_Subnetting_From_Zero.md)
