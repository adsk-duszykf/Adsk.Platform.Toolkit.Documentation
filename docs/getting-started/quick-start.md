---
sidebar_position: 1
title: Quick Start
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Quick Start

:::info Community SDK
This is not the official Autodesk SDK. For official packages, see: [npm](https://www.npmjs.com/~aps.sdk) | [NuGet](https://www.nuget.org/profiles/APS.SDK) | [PyPI](https://pypi.org/user/APS.SDK/)
:::

Get up and running with the APS SDK in minutes. This guide walks you through the basic pattern used across all services and all three supported languages.

## SDK Pattern

Every service follows the same pattern:

1. **Create a client** — pass a function that returns an access token
2. **Use the Fluent API** — chain methods matching the REST endpoint path
3. **Use Helper methods** — simplify multi-step workflows

The **Fluent API** mirrors the REST endpoint structure:

```
REST endpoint:  GET https://developer.api.autodesk.com / project / v1 / hubs
SDK call:                              client . DataMgtApi . Project . V1 . Hubs . GetAsync()
```

## Minimal Example

Here's how to get a list of hubs using the Data Management API:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.DataManagement;

// 1. Define how to get an access token
async Task<string> getAccessToken()
{
    // Return your access token here
    return "YOUR_ACCESS_TOKEN";
}

// 2. Create the client
var client = new DataManagementClient(getAccessToken);

// 3. Use the Fluent API
var hubs = await client.DataMgtApi.Project.V1.Hubs.GetAsync();

var hubIds = hubs?.Data?.Select(h => h?.Id ?? "").ToArray() ?? [];
Console.WriteLine($"Hubs: {string.Join(';', hubIds)}");
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { DataManagementClient } from "@adsk-platform/data-management";

// 1. Define how to get an access token
const getAccessToken = async (): Promise<string> => {
  // Return your access token here
  return "YOUR_ACCESS_TOKEN";
};

// 2. Create the client
const client = new DataManagementClient(getAccessToken);

// 3. Use the Fluent API
const hubs = await client.dataMgtApi.project.v1.hubs.get();

const hubIds = hubs?.data?.map(h => h.id) ?? [];
console.log(`Hubs: ${hubIds.join(";")}`);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_acc import ACCClient

# 1. Define how to get an access token
async def get_access_token() -> str:
    return "YOUR_ACCESS_TOKEN"

# 2. Create the client
client = ACCClient(get_access_token)

# 3. Use the Fluent API — mirrors the REST endpoint
# GET .../construction/issues/v1/projects/{id}/issues
issues = await client.issues.projects[project_id].issues.get()
```

</TabItem>
</Tabs>

## Using Helper Methods

Most services include a `Helper` object with methods that simplify common multi-step workflows:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.DataManagement;

var client = new DataManagementClient(getAccessToken);

// Navigate to a file by its path — combines multiple API calls internally
var file = await client.Helper.GetFileItemByPathAsync(
    "Account/Project/Folder/SubFolder/FileName.ext");

Console.WriteLine($"File ID: {file.Id}");
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { DataManagementClient } from "@adsk-platform/data-management";

const client = new DataManagementClient(getAccessToken);

// Helper methods simplify multi-step workflows
const file = await client.helper.getFileItemByPath(
  "Account/Project/Folder/SubFolder/FileName.ext"
);

console.log(`File ID: ${file.id}`);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_acc import ACCClient

client = ACCClient(get_access_token)

# Helper methods wrap multiple API calls
# (Available helpers depend on the Python package)
```

</TabItem>
</Tabs>

## Pagination with Helpers

APIs that return paginated data expose two patterns in the helper methods:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

**Streaming (for large datasets)** — returns `IAsyncEnumerable` for efficient parallelization:

```csharp
await foreach (var file in client.Helper.GetLatestFilesVersionAsync(projectId, folderId))
{
    Console.WriteLine(file.Name);
}
```

**Batch (for small datasets)** — returns all results in a single call:

```csharp
var allFiles = await client.Helper.GetAllLatestFilesVersionAsync(projectId, folderId);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// Async iteration for paginated results
for await (const file of client.helper.getLatestFilesVersion(projectId, folderId)) {
  console.log(file.name);
}
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Async iteration support (package-dependent)
async for item in client.helper.get_items(project_id, folder_id):
    print(item.name)
```

</TabItem>
</Tabs>

## Next Steps

- [Installation](./installation) — Install the SDK packages for your language
- [Authentication](./authentication) — Set up 2-legged or 3-legged authentication
- [Services](../services/data-management) — Explore individual service documentation
