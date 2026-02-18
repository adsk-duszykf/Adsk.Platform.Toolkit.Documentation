---
sidebar_position: 2
title: Data Connector
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC Data Connector

The Data Connector SDK provides APIs to interact with the [Autodesk Construction Cloud Data Connector Service](https://aps.autodesk.com/en/docs/acc/v1/overview/field-guide/data-connector/), enabling bulk data extraction from ACC projects.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.DataConnector
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/acc-data-connector
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# ACC Data Connector for Python is planned
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `DataConnectorClient`. This object provides access to the Data Connector API and the Helper methods.

### Get Jobs

```csharp
using Autodesk.ACC.DataConnector;
using Autodesk.ACC.DataConnector.Models;

var client = new DataConnectorClient(getAccessToken);

var accountId = "your-account-id";

// Base url: https://developer.api.autodesk.com/data-connector/v1/
var jobs = await client.Api
    .Accounts[accountId]
    .Jobs.GetAsync(r => r.QueryParameters.Sort = "asc");
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { DataConnectorClient } from "@adsk-platform/acc-data-connector";

const client = new DataConnectorClient(getAccessToken);

const jobs = await client.api
  .accounts.byAccountId(accountId)
  .jobs.get({ queryParameters: { sort: "asc" } });
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Data Connector SDK for Python is planned
```

</TabItem>
</Tabs>

## Links

- [Data Connector API Documentation](https://aps.autodesk.com/en/docs/acc/v1/overview/field-guide/data-connector/)
