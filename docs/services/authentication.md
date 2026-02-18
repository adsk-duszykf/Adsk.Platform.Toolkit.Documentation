---
sidebar_position: 1
title: Authentication
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Authentication Service

The Authentication SDK provides APIs to interact with the [Autodesk Authentication Service](https://aps.autodesk.com/developer/overview/authentication-api), including 2-legged and 3-legged OAuth flows.

## Installation

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```bash
dotnet add package Adsk.Platform.Authentication
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```bash
npm install @adsk-platform/authentication
```

</TabItem>
<TabItem value="python" label="Python">

```bash
pip install adsk-platform-httpclient
```

</TabItem>
</Tabs>

## Usage

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

The root object is `AuthenticationClient`. This object provides access to the Authentication API and the Helper methods.

### 2-Legged Authentication

```csharp
using Autodesk.Authentication;

var authClient = new AuthenticationClient();

// Use the helper to get a 2-legged access token
AuthTokenExtended authToken = await authClient.Helper.GetTwoLeggedToken(
    APS_CLIENT_ID,
    APS_CLIENT_SECRET,
    [AuthenticationScopeDefaults.DataWrite, AuthenticationScopeDefaults.DataRead]
);
```

### Using with Other Services

```csharp
using Autodesk.DataManagement;
using Autodesk.Authentication;

AuthenticationClient authClient = new();

async Task<string> getAccessToken()
{
    var token = await authClient.Helper.GetTwoLeggedToken(
        APS_CLIENT_ID, APS_CLIENT_SECRET,
        [AuthenticationScopeDefaults.DataWrite]);

    return token?.AccessToken
        ?? throw new InvalidOperationException();
}

var dmClient = new DataManagementClient(getAccessToken);
var hubs = await dmClient.DataMgtApi.Project.V1.Hubs.GetAsync();
```

### User Info

```csharp
var authClient = new AuthenticationClient();
var userInfo = await authClient.Helper.GetUserInfoAsync("your-three-legged-token");
```

:::note
The user info endpoint is only available through the `Helper` class.
:::

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AuthenticationClient } from "@adsk-platform/authentication";
import { DataManagementClient } from "@adsk-platform/data-management";

const authClient = new AuthenticationClient();

const getAccessToken = async (): Promise<string> => {
  const token = await authClient.helper.getTwoLeggedToken(
    APS_CLIENT_ID,
    APS_CLIENT_SECRET,
    ["data:read", "data:write"]
  );
  if (!token?.accessToken) throw new Error("Failed to get token");
  return token.accessToken;
};

// Use with any service client
const dmClient = new DataManagementClient(getAccessToken);
const hubs = await dmClient.dataMgtApi.project.v1.hubs.get();
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_common_httpclient import AuthenticationClient

auth_client = AuthenticationClient()

async def get_access_token() -> str:
    token = await auth_client.get_two_legged_token(
        APS_CLIENT_ID,
        APS_CLIENT_SECRET,
        ["data:read", "data:write"]
    )
    return token.access_token
```

</TabItem>
</Tabs>

## Available Scopes

| Scope | Description |
|-------|-------------|
| `data:read` | Read access to data |
| `data:write` | Write access to data |
| `data:create` | Create new data |
| `data:search` | Search data |
| `bucket:read` | Read bucket metadata |
| `bucket:create` | Create buckets |
| `bucket:delete` | Delete buckets |
| `account:read` | Read account info |
| `account:write` | Write account info |

## Links

- [APS Authentication API](https://aps.autodesk.com/developer/overview/authentication-api)
- [OAuth 2.0 Documentation](https://aps.autodesk.com/en/docs/oauth/v2/developers_guide/overview/)
