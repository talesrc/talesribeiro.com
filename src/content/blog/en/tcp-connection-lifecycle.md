---
title: 'The life of a TCP connection'
description: 'From SYN to TIME_WAIT: what actually happens when a client talks to a server, and why it matters when you run Kubernetes.'
date: 2026-12-15
tags: ['networking', 'tcp', 'linux']
draft: true
translationKey: tcp-connection-lifecycle
---

> Draft example. While `draft: true` it only shows in `npm run dev`, never in the published site.
> Copy this file to start a new post.

## The three-way handshake

```bash
# Watch a handshake happen
sudo tcpdump -i any -n 'tcp port 8080 and (tcp[tcpflags] & (tcp-syn|tcp-fin) != 0)'
```

## Why TIME_WAIT exists

...

## What this means on Kubernetes

...
