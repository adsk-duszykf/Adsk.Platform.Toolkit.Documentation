---
sidebar_position: 4
title: RFIs
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC RFIs

The RFIs SDK provides APIs to interact with the [Autodesk Construction Cloud RFIs Service](https://aps.autodesk.com/en/docs/bim360/v1/tutorials/rfis/retrieve-rfis-container-id/), enabling creation, management, and tracking of Requests for Information.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.RFIs
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
# ACC RFIs for TypeScript is planned
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# ACC RFIs for Python is planned
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `RFIsClient`. This object provides access to the ACC RFIs APIs and the Helper methods.

```csharp
using Autodesk.ACC.RFIs;

var client = new RFIsClient(getAccessToken);

// Use the Fluent API to interact with the RFIs service
var rfis = await client.Api
    .V2.Containers[containerId]
    .Rfis.GetAsync();
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// RFIs TypeScript SDK is planned
```

</TabItem>
<TabItem value="python" label="Python">

```python
# RFIs Python SDK is planned
```

</TabItem>
</Tabs>

## Links

- [RFIs API Documentation](https://aps.autodesk.com/en/docs/bim360/v1/tutorials/rfis/retrieve-rfis-container-id/)
