---
sidebar_position: 2
title: Data Management
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Data Management Service

The Data Management SDK provides APIs to interact with the [Autodesk Data Management Service](https://aps.autodesk.com/developer/overview/data-management-api), including hubs, projects, folders, items, and the Object Storage Service (OSS).

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.DataManagement
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/data-management
```

</TabItem>
<TabItem value="python" label="Python">

```bash
# Data Management for Python is planned
# See the C# or TypeScript SDK for now
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `DataManagementClient`. This object provides access to the Data Management API and the Helper methods.

### Get Hubs

```csharp
using Autodesk.DataManagement;

var client = new DataManagementClient(getAccessToken);

var hubs = await client.DataMgtApi.Project.V1.Hubs.GetAsync();
```

### Get File by Path (Helper)

```csharp
// Navigate to a file using its full path
var file = await client.Helper.GetFileItemByPathAsync(
    "Account/Project/Folder/SubFolder/FileName.ext");

Console.WriteLine($"File ID: {file.Id}");
```

### Urn vs Id

The SDK uses `urn` and `id` interchangeably. The `id` is a unique identifier for a folder, item, or version — it's a string with the prefix `urn`.

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { DataManagementClient } from "@adsk-platform/data-management";

const client = new DataManagementClient(getAccessToken);

// Get hubs
const hubs = await client.dataMgtApi.project.v1.hubs.get();

// Navigate folders
const projects = await client.dataMgtApi.project.v1
  .hubs.byHubId(hubId)
  .projects.get();
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Data Management SDK for Python is planned
# For now, use the HTTP client directly
from autodesk_common_httpclient import create_http_client

http = create_http_client(get_access_token)
response = await http.get(
    "https://developer.api.autodesk.com/project/v1/hubs"
)
```

</TabItem>
</Tabs>

## Filtering

### Basic Filtering

Some endpoints support filters as query parameters:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
var contents = await client.DataMgtApi.Data.V1
    .Projects[projectId]
    .Folders[folderId]
    .Contents.GetAsync(r =>
    {
        r.QueryParameters.Filtertype = ["item"];
        r.QueryParameters.FilterextensionType = ["items:autodesk.bim360:File"];
    });
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
const contents = await client.dataMgtApi.data.v1
  .projects.byProjectId(projectId)
  .folders.byFolderId(folderId)
  .contents.get({
    queryParameters: {
      "filter[type]": ["item"],
      "filter[extension.type]": ["items:autodesk.bim360:File"],
    },
  });
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Use query parameters with the HTTP client
response = await http.get(
    f"https://developer.api.autodesk.com/data/v1/projects/{project_id}/folders/{folder_id}/contents",
    params={"filter[type]": "item"}
)
```

</TabItem>
</Tabs>

### Advanced Filtering (C#)

For complex filters that aren't supported by IntelliSense, use the `CreateRequestWithFilters` method:

```csharp
var filters = new List<(string, string)>
{
    ("filter[extension.type]", "items:autodesk.bim360:File"),
    ("filter[type]", "item"),
    ("filter[attributes.fileName]-contains", "Floor")
};

var requestInfo = client.DataMgtApi.Data.V1
    .Projects[projectId]
    .Folders[folderId]
    .Search.ToGetRequestInformation();

var searchUri = client.Helper.CreateRequestWithFilters(requestInfo, filters);

var result = await client.DataMgtApi.Data.V1
    .Projects[projectId]
    .Folders[folderId]
    .Search.WithUrl(searchUri).GetAsync();
```

## Links

- [Data Management API Documentation](https://aps.autodesk.com/developer/overview/data-management-api)
- [Filtering Guide](https://aps.autodesk.com/en/docs/data/v2/developers_guide/filtering/)
