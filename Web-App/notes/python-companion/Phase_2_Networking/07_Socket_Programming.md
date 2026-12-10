# Lesson 07 — Socket Programming

## Goal
Use Python sockets to understand how programs communicate over a network.

## 1. What is a socket?
A socket is a software endpoint for communication. Applications use sockets to send and receive data using transport protocols.

## 2. TCP client example
This example connects to a service you control or a public test service whose use is permitted. It only establishes a connection and does not send application data.

```python
import socket

host = "example.com"
port = 443

try:
    with socket.create_connection((host, port), timeout=5) as connection:
        print(f"Connected to {host}:{port}")
except OSError as error:
    print(f"Connection failed: {error}")
```

A successful TCP connection means the TCP handshake completed. It does not prove that an application login or service operation will succeed.

## 3. Timeout
Always consider a timeout for network operations. Without one, a program may wait longer than expected.

## Exercise
Create a TCP connection tester that asks for a hostname and port, performs DNS resolution and attempts a connection with a short timeout. Restrict testing to your own lab or authorised services.

## Check yourself
What does a successful TCP connection tell you, and what does it not tell you?
