---
sidebar_position: 3
title: Model Properties
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC Model Properties

The Model Properties SDK provides APIs to interact with the [Autodesk Construction Cloud Model Properties Service](https://aps.autodesk.com/en/docs/acc/v1/reference/http/index-v2-index-fields-get/), enabling indexing and querying of model element properties.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.ModelProperties
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
# ACC Model Properties for TypeScript is planned
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# ACC Model Properties for Python is planned
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `ModelPropertiesClient`. This object provides access to the ACC Model Properties APIs and the Helper methods.

```csharp
using Autodesk.ACC.ModelProperties;

var client = new ModelPropertiesClient(getAccessToken);

// Use the Helper to run a query and automatically wait for completion
var result = await client.Helper.QueryPropertiesAsync(projectId, indexId, query);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// Model Properties TypeScript SDK is planned
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Model Properties Python SDK is planned
```

</TabItem>
</Tabs>

## Links

- [Model Properties API](https://aps.autodesk.com/en/docs/acc/v1/reference/http/index-v2-index-fields-get/)
