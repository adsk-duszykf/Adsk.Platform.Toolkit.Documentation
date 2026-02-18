---
sidebar_position: 6
title: Account Admin
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC Account Admin

The Account Admin SDK provides APIs to interact with the [Autodesk Construction Cloud Account Admin Service](https://aps.autodesk.com/en/docs/acc/v1/reference/http/), enabling management of accounts, projects, users, and companies.

:::caution In Development
This SDK is currently in development. APIs may change without notice.
:::

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.AccountAdmin
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/acc-account-admin
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# ACC Account Admin for Python is planned
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.ACC.AccountAdmin;

var client = new AccountAdminClient(getAccessToken);

// Get projects for an account
var projects = await client.Api
    .Hq.V1.Accounts[accountId]
    .Projects.GetAsync();
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AccountAdminClient } from "@adsk-platform/acc-account-admin";

const client = new AccountAdminClient(getAccessToken);

const projects = await client.api
  .hq.v1.accounts.byAccountId(accountId)
  .projects.get();
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Account Admin SDK for Python is planned
```

</TabItem>
</Tabs>

## Links

- [ACC Account Admin API](https://aps.autodesk.com/en/docs/acc/v1/reference/http/)
