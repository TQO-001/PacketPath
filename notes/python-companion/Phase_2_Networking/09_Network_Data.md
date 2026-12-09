# Lesson 09 — Working with Network Data

## Goal
Parse structured and semi-structured data used in network engineering.

## 1. CSV
CSV is useful for inventories and exports.

```python
import csv

with open("inventory.csv", newline="", encoding="utf-8") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(row["hostname"], row["ip"])
```

Example CSV:
```csv
hostname,ip,vlan
SW-01,192.168.1.1,10
SW-02,192.168.1.2,20
```

## 2. JSON
JSON is commonly used by APIs.

```python
import json

data = {
    "hostname": "SW-01",
    "ip": "192.168.1.1",
    "vlan": 10
}

encoded = json.dumps(data, indent=2)
print(encoded)
```

## 3. Validate before trusting
Data from spreadsheets, APIs, or device output may be missing or malformed. Validate addresses and convert numeric fields carefully.

## Exercise
Read an inventory CSV, validate each IP with `ipaddress.ip_address()`, and print a report of valid entries and invalid entries.

## Check yourself
Why should a network automation script validate input from an inventory file?
