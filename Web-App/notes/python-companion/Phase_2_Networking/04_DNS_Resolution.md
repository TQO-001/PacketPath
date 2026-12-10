# Lesson 04 — DNS Resolution

## Goal
Use Python to resolve hostnames and understand forward and reverse lookups.

## 1. What DNS does
DNS translates names such as `example.com` into IP addresses. A forward lookup asks for an address associated with a name. A reverse lookup asks for a name associated with an IP address; reverse DNS may not exist or may not match the expected hostname.

## 2. Standard-library module
Python's `socket` module provides DNS-related functions.

```python
import socket

hostname = "example.com"
addresses = socket.getaddrinfo(hostname, None)

for result in addresses:
    print(result[4][0])
```

`getaddrinfo()` can return multiple records and may return IPv4 and IPv6 results.

## 3. Simple lookup
```python
import socket

try:
    print(socket.gethostbyname("example.com"))
except socket.gaierror as error:
    print(f"DNS lookup failed: {error}")
```

This simple function returns an IPv4 address when available.

## Exercise
Ask the user for a hostname, resolve it using `getaddrinfo()`, and display unique returned IP addresses. Handle lookup errors.

## Important
A DNS lookup failure does not necessarily mean the host is offline. DNS, routing, firewall policy, and host availability are different things.

## Check yourself
1. What does DNS do?
2. Why can one hostname return more than one IP address?
3. Does a successful DNS lookup prove the server is reachable?
