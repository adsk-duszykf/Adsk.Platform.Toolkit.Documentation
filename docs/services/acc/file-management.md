---
sidebar_position: 1
title: File Management
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ACC File Management

The File Management SDK provides APIs to interact with the [Autodesk Construction Cloud File Management Service](https://aps.autodesk.com/en/docs/acc/v1/reference/http/v1-files-export-pdf-files-POST/), including custom attributes management.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.ACC.FileManagement
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/acc-file-management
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

The root object is `FileManagementClient`. This object provides access to the ACC File Management APIs and the Helper methods.

### Get Custom Attribute Definitions

```csharp
using Autodesk.ACC.FileManagement;
using Autodesk.ACC.FileManagement.Models;

var client = new FileManagementClient(getAccessToken);

var projectId = "your-project-id";
var folderId = "urn:adsk.wipprod:fs.folder:co.xxxxx";

// The API base url: https://developer.api.autodesk.com/bim360/docs/v1/
var attrDef = await client.Api
    .Projects[projectId]
    .Folders[folderId]
    .CustomAttributeDefinitions.GetAsync();
```

### Update Custom Attributes (Helper)

The helper wraps multiple steps: get definitions, validate values, then update:

```csharp
using Autodesk.ACC.FileManagement.Helpers;
using Autodesk.Authentication.Helpers.Models;

var projectId = "your-project-id";
var folderId = "urn:adsk.wipprod:fs.folder:co.xxxxx";
var fileId = "urn:adsk.wipprod:dm.lineage:file:co.xxxxx";

var attributes = new List<CustomAttribute>()
{
    (Name: "MyTextAttribute", Value: "NewValue"),
};

var errors = await client.Helper.UpdateCustomAttributesAsync(
    projectId, fileId, fileId, attributes);
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { FileManagementClient } from "@adsk-platform/acc-file-management";

const client = new FileManagementClient(getAccessToken);

const attrDefs = await client.api
  .projects.byProjectId(projectId)
  .folders.byFolderId(folderId)
  .customAttributeDefinitions.get();
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_acc import ACCClient

client = ACCClient(get_access_token)

# Access file management APIs through the ACC client
# API structure mirrors the REST endpoints
```

</TabItem>
</Tabs>

## Links

- [ACC File Management API](https://aps.autodesk.com/en/docs/acc/v1/reference/http/v1-files-export-pdf-files-POST/)
