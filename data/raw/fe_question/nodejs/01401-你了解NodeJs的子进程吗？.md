---
id: "fe-1401"
title: "你了解NodeJs的子进程吗？"
issue_number: 1401
issue_url: "https://github.com/haizlin/fe-interview/issues/1401"
labels: ["NodeJs"]
created_at: "2019-10-18T02:30:52Z"
direction: "frontend"
category: "nodejs"
---

# 你了解NodeJs的子进程吗？

## 题目原文（来自 Issue #1401）

你了解NodeJs的子进程吗？

## 社区答案（3 条评论）

### 答案 1（@zhaofeipeter，0 👍）

  node遵循的是单线程单进程的模式，node的单线程是指js的引擎只有一个实例，且在nodejs的主线程中执行，同时node以事件驱动的方式处理IO等异步操作。node的单线程模式，只维持一个主线程，大大减少了线程间切换的开销。

  但是node的单线程使得在主线程不能进行CPU密集型操作，否则会阻塞主线程。对于CPU密集型操作，在node中通过child_process可以创建独立的子进程，父子进程通过IPC通信，子进程可以是外部应用也可以是node子程序，子进程执行后可以将结果返回给父进程。

---

### 答案 2（@zsasjy，0 👍）

- node的主线程为单线程，单线程提高了代码的运行速度，但node内部使用多线程完成IO操作，当某些操作阻塞主线程时，则将开启子线程用于处理操作，将最终操作结果返回给主线程即可。
- node中使用child_process创建子线程，通常使用child_process.spawn()、child_process.exec()、child_process.execFile() 或 child_process.fork()进行子线程的创建工作

---

### 答案 3（@FeelyChau，0 👍）

在 Node.js 中，启动多线程/多进程的方式有以下几种：

1. 使用 child_process 模块：Node.js 中的 child_process 模块提供了一组 API，可以让我们在子进程中运行独立的 Node.js 实例或者其他操作系统的命令行工具。我们可以使用 child_process.fork() 方法来创建一个新的 Node.js 子进程，并在其中执行 JavaScript 代码。每个子进程都是独立的，它们之间可以共享进程间通信（IPC）通道，以便进行数据传输和协调操作。

2. 使用 cluster 模块：Node.js 中的 cluster 模块可以让我们创建一个主进程和多个工作进程，以便利用多个 CPU 核心来处理请求。cluster 模块会自动将连接均匀地分配给各个工作进程，以便实现负载均衡。我们只需要编写一个主进程代码和一个工作进程代码，并通过 cluster.fork() 方法来创建多个工作进程。

3. 使用 worker_threads 模块：Node.js 10.x 版本引入了 worker_threads 模块，它可以让我们在 Node.js 中启动真正的多线程应用程序。worker_threads 模块提供了类似于 Web Workers 的 API，可以让我们创建多个工作线程并在其中运行 JavaScript 代码。每个工作线程都有自己的全局变量和事件循环，以便实现真正的并行处理。

三种启动多线程/多进程的方式，虽然都可以实现 Node.js 中的并行应用程序，但是它们之间还是有一些差异的，具体如下：

1. child_process 模块：这种方式适用于需要在不同的进程中运行独立的 Node.js 实例或其他操作系统的命令行工具的情况。每个子进程都是独立的，它们之间可以通过进程间通信（IPC）实现数据共享和协调操作。

2. cluster 模块：这种方式适用于需要利用多个 CPU 核心来处理请求，提高性能和吞吐量的情况。在 cluster 模块中，我们可以创建一个主进程和多个工作进程，主进程负责维护工作进程池，工作进程负责处理具体的请求。

3. worker_threads 模块：这种方式适用于需要实现真正的多线程应用程序的情况。worker_threads 模块提供了类似于 Web Workers 的 API，可以让我们创建多个工作线程并在其中运行 JavaScript 代码。每个工作线程都有自己的全局变量和事件循环，以便实现真正的并行处理。

---
