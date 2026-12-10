# Lesson 06 — TCP and UDP

## Goal
Understand the two common transport protocols and identify ports in Python.

## 1. TCP
TCP is connection-oriented. It provides ordered, reliable delivery of a byte stream, with retransmission and flow control.

Common services using TCP include SSH (usually port 22), HTTPS (usually port 443), and many management interfaces.

## 2. UDP
UDP sends datagrams without establishing a TCP-style connection. It has lower protocol overhead, but does not itself guarantee delivery or ordering.

DNS commonly uses UDP port 53 for many queries, though DNS can also use TCP.

## 3. IP address versus port
An IP address identifies a network interface/address. A port identifies an application endpoint at the transport layer.

A connection endpoint is often described as:
`IP address + transport protocol + port`

## 4. Python representation
```python
import socket

print(socket.getservbyport(22, "tcp"))   # often ssh
print(socket.getservbyport(53, "udp"))   # often domain
```

Service-name mappings depend on the system's service database.

## Exercise
Create a small protocol reference program that accepts a protocol name and port number, validates the port range (0–65535), and displays the transport protocol and common service name if available.

## Check yourself
1. What does TCP provide that UDP does not provide by itself?
2. What is the difference between an IP address and a port?
3. Is DNS exclusively UDP?
