---
sidebar_position: 5
title: Issues
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC Issues

The Issues SDK provides APIs to interact with the [Autodesk Construction Cloud Issues Service](https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-users-me-GET/), enabling creation and management of project issues.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.Issues
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
# ACC Issues for TypeScript is planned
```

</TabItem>
<TabItem value="python" label="Python">

```bash
pip install adsk-platform-acc
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `IssuesClient`. This object provides access to the ACC Issues APIs and the Helper methods.

```csharp
using Autodesk.ACC.Issues;

var client = new IssuesClient(getAccessToken);

// Get issues for a project
var issues = await client.Api
    .Construction.Issues.V1
    .Projects[projectId]
    .Issues.GetAsync();
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// Issues TypeScript SDK is planned
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_acc import ACCClient

client = ACCClient(get_access_token)

# Use the fluent API — mirrors the REST endpoint:
# GET /construction/issues/v1/projects/{id}/issues
issues = await client.issues.projects[project_id].issues.get()
```

</TabItem>
</Tabs>

## Links

- [Issues API Documentation](https://aps.autodesk.com/en/docs/acc/v1/reference/http/issues-users-me-GET/)
