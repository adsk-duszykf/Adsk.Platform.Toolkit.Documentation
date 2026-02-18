---
sidebar_position: 3
title: Query Parameters
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Query Parameters

Query parameters are key-value pairs appended to the URL to filter or modify requests. They're typically used in GET requests to specify criteria for the returned data.

```
https://developer.api.autodesk.com/data/v1/projects/:project_id/folders/:folder_id/search?page[number]=1
```

## Implemented Query Parameters

Most query parameters are supported by the SDK with IntelliSense/autocomplete:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.DataManagement;
using Autodesk.DataManagement.Models;

// Get the first page of search results
var results = await client.DataMgtApi.Data.V1
    .Projects["project_id"]
    .Folders["folder_id"]
    .Search.GetAsync(r =>
    {
        // Typed query parameter: page[number]
        r.QueryParameters.Pagenumber = 1;
    });
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// Typed query parameters with autocomplete
const results = await client.dataMgtApi.data.v1
  .projects.byProjectId("project_id")
  .folders.byFolderId("folder_id")
  .search.get({
    queryParameters: {
      "page[number]": 1,
    },
  });
```

</TabItem>
<TabItem value="python" label="Python">

```python
# Query parameters via the fluent API
results = await client.issues.projects[project_id].issues.get(
    query_parameters={"page[number]": 1}
)
```

</TabItem>
</Tabs>

## Custom Query Parameters (C#)

Some query parameters are not yet implemented in the SDK. Use the `QueryParameterHandlerOption` middleware to add them:

```csharp
using Autodesk.DataManagement;
using Autodesk.Common.HttpClientLibrary.Middleware.Options;

// Create custom query parameter configuration
var queryParamOptions = new QueryParameterHandlerOption();
queryParamOptions.QueryParameters.Add("filter[fileType]", "rvt,jpg");
queryParamOptions.QueryParameters.Add("filter[attributes.fileName]-contains", "floor");

var results = await client.DataMgtApi.Data.V1
    .Projects["project_id"]
    .Folders["folder_id"]
    .Search.GetAsync(r =>
    {
        r.QueryParameters.Pagenumber = 1;
        // Add custom query parameters via middleware
        r.Options.Add(queryParamOptions);
    });
```

:::tip
This approach works with any endpoint and lets you pass arbitrary query parameters not yet covered by IntelliSense.
:::
