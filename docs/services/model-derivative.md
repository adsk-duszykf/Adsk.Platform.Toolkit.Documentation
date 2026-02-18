---
sidebar_position: 3
title: Model Derivative
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Model Derivative Service

The Model Derivative SDK provides APIs to interact with the [Autodesk Model Derivative Service](https://aps.autodesk.com/en/docs/model-derivative/v2/developers_guide/overview/), including translating designs, extracting metadata, and querying model properties.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ModelDerivative
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/model-derivative
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# Model Derivative for Python is planned
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `ModelDerivativeClient`. This object provides access to the Model Derivative APIs and the Helper methods.

```csharp
using Autodesk.ModelDerivative;

// Create client with region specification
var client = new ModelDerivativeClient(Location.US, getAccessToken);
```

### Query Specific Properties

Use the `GetSpecificPropertiesAsync` helper to query model properties with automatic polling:

```csharp
using Autodesk.ModelDerivative;
using Autodesk.ModelDerivative.Helpers.Models;

var client = new ModelDerivativeClient(Location.US, getAccessToken);

var fileURN = "urn:adsk.wipprod:fs.file:vf.xxxxx?version=1";
var modelGuid = "c0337487-5b66-422b-a284-c273b424af54";

// Build the query: {"$in": ["objectid", 2]}
var query = new UntypedObject(new Dictionary<string, UntypedNode> {
    { "$in", new UntypedArray([
        new UntypedString("objectid"),
        new UntypedInteger(2)
    ])}
});

var properties = await client.Helper.GetSpecificPropertiesAsync(
    fileURN, modelGuid, query);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { ModelDerivativeClient } from "@adsk-platform/model-derivative";

const client = new ModelDerivativeClient("US", getAccessToken);

// Get metadata
const metadata = await client.api.designdata
  .byUrn(encodedUrn)
  .metadata.get();

// Query specific properties
const properties = await client.helper.getSpecificProperties(
  fileUrn,
  modelGuid,
  { $in: ["objectid", 2] }
);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Model Derivative SDK for Python is planned
```

</TabItem>
</Tabs>

## Regions

The Model Derivative service supports multiple deployment regions:

| Region | C# Enum | Description |
|--------|---------|-------------|
| US | `Location.US` | United States data center |
| EMEA | `Location.EMEA` | Europe, Middle East, Africa data center |

## Links

- [Model Derivative API Documentation](https://aps.autodesk.com/en/docs/model-derivative/v2/developers_guide/overview/)
- [Supported Translations](https://aps.autodesk.com/en/docs/model-derivative/v2/developers_guide/supported-translations/)
