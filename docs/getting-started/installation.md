---
sidebar_position: 2
title: Installation
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Installation

:::info Community SDK
This is not the official Autodesk SDK. For official packages, see: [npm](https://www.npmjs.com/~aps.sdk) | [NuGet](https://www.nuget.org/profiles/APS.SDK) | [PyPI](https://pypi.org/user/APS.SDK/)
:::

Install the APS SDK packages for your preferred language. Each service is distributed as a separate package so you can install only what you need.

## Prerequisites

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

- .NET 8.0 or later
- A C# IDE (Visual Studio, VS Code, Rider)

</TabItem>
<TabItem value="typescript" label="TypeScript">

- [Node.js](https://nodejs.org/) >= 18 or [Bun](https://bun.sh/) >= 1.0.0
- TypeScript >= 5.0

</TabItem>
<TabItem value="python" label="Python">

- Python >= 3.10
- pip or [uv](https://github.com/astral-sh/uv) package manager

</TabItem>
</Tabs>

## Core Packages

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
# Authentication
dotnet add package Adsk.Platform.Authentication

# Data Management (includes OSS)
dotnet add package Adsk.Platform.DataManagement

# Model Derivative
dotnet add package Adsk.Platform.ModelDerivative
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
# Using npm
npm install @adsk-platform/authentication @adsk-platform/httpclient
npm install @adsk-platform/data-management
npm install @adsk-platform/model-derivative

# Using bun
bun add @adsk-platform/authentication @adsk-platform/httpclient
bun add @adsk-platform/data-management
bun add @adsk-platform/model-derivative
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# Shared HTTP client and auth utilities
pip install adsk-platform-httpclient

# ACC (Autodesk Construction Cloud) SDK
pip install adsk-platform-acc
```

</TabItem>
</Tabs>

## ACC Packages

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
# ACC File Management (Custom Attributes)
dotnet add package Adsk.Platform.ACC.FileManagement

# ACC Data Connector
dotnet add package Adsk.Platform.ACC.DataConnector

# ACC Model Properties
dotnet add package Adsk.Platform.ACC.ModelProperties

# ACC RFIs
dotnet add package Adsk.Platform.ACC.RFIs

# ACC Issues
dotnet add package Adsk.Platform.ACC.Issues

# ACC Account Admin
dotnet add package Adsk.Platform.ACC.AccountAdmin

# ACC Cost Management
dotnet add package Adsk.Platform.ACC.CostManagement
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
# ACC Account Admin
npm install @adsk-platform/acc-account-admin

# ACC Data Connector
npm install @adsk-platform/acc-data-connector

# ACC File Management
npm install @adsk-platform/acc-file-management
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# The ACC package includes Issues, File Management, and more
pip install adsk-platform-acc
```

</TabItem>
</Tabs>

## Package Summary

| Service | C# (NuGet) | TypeScript (npm) | Python (PyPI) |
|---------|-----------|-----------------|--------------|
| HTTP Client | `Adsk.Platform.HttpClient` | `@adsk-platform/httpclient` | `adsk-platform-httpclient` |
| Authentication | `Adsk.Platform.Authentication` | `@adsk-platform/authentication` | — |
| Data Management | `Adsk.Platform.DataManagement` | `@adsk-platform/data-management` | — |
| Model Derivative | `Adsk.Platform.ModelDerivative` | `@adsk-platform/model-derivative` | — |
| ACC File Management | `Adsk.Platform.ACC.FileManagement` | `@adsk-platform/acc-file-management` | `adsk-platform-acc` |
| ACC Data Connector | `Adsk.Platform.ACC.DataConnector` | `@adsk-platform/acc-data-connector` | — |
| ACC Model Properties | `Adsk.Platform.ACC.ModelProperties` | — | — |
| ACC RFIs | `Adsk.Platform.ACC.RFIs` | — | — |
| ACC Issues | `Adsk.Platform.ACC.Issues` | — | `adsk-platform-acc` |
| ACC Account Admin | `Adsk.Platform.ACC.AccountAdmin` | `@adsk-platform/acc-account-admin` | — |
| ACC Cost Management | `Adsk.Platform.ACC.CostManagement` | — | — |

## Next Steps

- [Authentication](./authentication) — Set up your credentials and authentication flow
- [Quick Start](./quick-start) — Build your first API call
