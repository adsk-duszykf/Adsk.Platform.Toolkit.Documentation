---
sidebar_position: 3
title: Authentication
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Authentication

Every APS SDK client requires an **access token provider** — a function that returns a valid access token. This design enables flexible token management: you can use the built-in authentication helpers, bring your own token, or integrate with any OAuth flow.

## 2-Legged Authentication (Client Credentials)

The most common pattern for server-to-server applications. Use your APS app's client ID and secret to obtain an access token.

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.Authentication;
using Autodesk.DataManagement;

var APS_CLIENT_ID = "your-client-id";
var APS_CLIENT_SECRET = "your-client-secret";

// Create the authentication client
AuthenticationClient authClient = new();

// Define the token provider
async Task<string> getAccessToken()
{
    var token = await authClient.Helper.GetTwoLeggedToken(
        APS_CLIENT_ID,
        APS_CLIENT_SECRET,
        [AuthenticationScopeDefaults.DataRead, AuthenticationScopeDefaults.DataWrite]
    );

    return token?.AccessToken
        ?? throw new InvalidOperationException("Failed to get access token");
}

// Pass the token provider to any service client
var dmClient = new DataManagementClient(getAccessToken);
var hubs = await dmClient.DataMgtApi.Project.V1.Hubs.GetAsync();
```

:::tip Token Caching
The `GetTwoLeggedToken` helper automatically caches and refreshes the token, so you don't need to manage token expiry yourself.
:::

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AuthenticationClient } from "@adsk-platform/authentication";
import { DataManagementClient } from "@adsk-platform/data-management";

const APS_CLIENT_ID = "your-client-id";
const APS_CLIENT_SECRET = "your-client-secret";

const authClient = new AuthenticationClient();

const getAccessToken = async (): Promise<string> => {
  const token = await authClient.helper.getTwoLeggedToken(
    APS_CLIENT_ID,
    APS_CLIENT_SECRET,
    ["data:read", "data:write"]
  );

  if (!token?.accessToken) throw new Error("Failed to get access token");
  return token.accessToken;
};

const dmClient = new DataManagementClient(getAccessToken);
const hubs = await dmClient.dataMgtApi.project.v1.hubs.get();
```

</TabItem>
<TabItem value="python" label="Python">

```python
from autodesk_common_httpclient import AuthenticationClient
from autodesk_acc import ACCClient

APS_CLIENT_ID = "your-client-id"
APS_CLIENT_SECRET = "your-client-secret"

auth_client = AuthenticationClient()

async def get_access_token() -> str:
    token = await auth_client.get_two_legged_token(
        APS_CLIENT_ID,
        APS_CLIENT_SECRET,
        ["data:read", "data:write"]
    )
    return token.access_token

client = ACCClient(get_access_token)
```

</TabItem>
</Tabs>

## 3-Legged Authentication (Authorization Code)

For applications acting on behalf of a user. The C# SDK provides integration with ASP.NET Core authentication middleware.

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

**1. Configure the middleware** in `Program.cs`:

```csharp
using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
})
.AddCookie(options =>
{
    options.LoginPath = "/signin";
    options.LogoutPath = "/signout";
});

// Add Autodesk authentication
builder.Services.AddAuthentication().AddAutodesk(options =>
{
    options.ClientId = builder.Configuration["AUTODESK_CLIENT_ID"]
        ?? throw new ArgumentException("'AUTODESK_CLIENT_ID' is undefined");
    options.ClientSecret = builder.Configuration["AUTODESK_CLIENT_SECRET"]
        ?? throw new ArgumentException("'AUTODESK_CLIENT_SECRET' is undefined");
    options.Scope.Add("data:read");
    options.CallbackPath = "/signin-autodesk";
    options.SaveTokens = true;
});

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();
```

**2. Create sign-in/sign-out endpoints:**

```csharp
[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    [HttpGet("~/signin")]
    public IActionResult SignIn()
    {
        return Challenge(
            new AuthenticationProperties { RedirectUri = "/" },
            AutodeskAuthenticationDefaults.AuthenticationScheme);
    }

    [HttpGet("~/signout")]
    public IActionResult SignOut()
    {
        return SignOut(
            new AuthenticationProperties { RedirectUri = "/" },
            CookieAuthenticationDefaults.AuthenticationScheme);
    }

    [HttpGet("token")]
    [Authorize]
    public async Task<IActionResult> GetToken()
    {
        var accessToken = await HttpContext.GetTokenAsync(
            AutodeskAuthenticationDefaults.AuthenticationScheme,
            "access_token");

        return string.IsNullOrEmpty(accessToken)
            ? Unauthorized("No access token available.")
            : Ok(accessToken);
    }
}
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
// 3-legged auth typically involves a web server OAuth flow.
// Use your preferred framework (Express, Fastify, etc.)
// and pass the resulting token to the SDK:

const getAccessToken = async (): Promise<string> => {
  // Retrieve the token from your session/database
  return session.accessToken;
};

const client = new DataManagementClient(getAccessToken);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# 3-legged auth involves a web server OAuth flow.
# Use your preferred framework (FastAPI, Flask, etc.)
# and pass the resulting token to the SDK:

async def get_access_token() -> str:
    # Retrieve the token from your session/database
    return session["access_token"]

client = ACCClient(get_access_token)
```

</TabItem>
</Tabs>

## Advanced: Manual Token Request

If you need full control over the token request:

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

```csharp
using Autodesk.Authentication;

var authClient = new AuthenticationClient();

var body = new TokenPostRequestBody()
{
    GrantType = Granttype.Client_credentials,
    Scope = "data:read data:write"
};

var authString = AuthenticationClientHelper.CreateAuthorizationString(
    APS_CLIENT_ID, APS_CLIENT_SECRET);

AuthToken token = await authClient.Authentication.V2.Token.PostAsync(body, r =>
{
    r.Headers.Add("Authorization", authString);
});
```

</TabItem>
<TabItem value="typescript" label="TypeScript">

```typescript
import { AuthenticationClient } from "@adsk-platform/authentication";

const authClient = new AuthenticationClient();

// Manual token request via the Fluent API
const token = await authClient.api.authentication.v2.token.post({
  grant_type: "client_credentials",
  scope: "data:read data:write",
  client_id: APS_CLIENT_ID,
  client_secret: APS_CLIENT_SECRET,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
import httpx

async def get_token_manual() -> str:
    async with httpx.AsyncClient() as http:
        response = await http.post(
            "https://developer.api.autodesk.com/authentication/v2/token",
            data={
                "grant_type": "client_credentials",
                "client_id": APS_CLIENT_ID,
                "client_secret": APS_CLIENT_SECRET,
                "scope": "data:read data:write",
            },
        )
        return response.json()["access_token"]
```

</TabItem>
</Tabs>

## User Info

<Tabs groupId="language">
<TabItem value="csharp" label="C#" default>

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
const authClient = new AuthenticationClient();
const userInfo = await authClient.helper.getUserInfo("your-three-legged-token");
```

</TabItem>
<TabItem value="python" label="Python">

```python
# User info retrieval depends on your auth flow
# Use the three-legged token to call the /userinfo endpoint
```

</TabItem>
</Tabs>
