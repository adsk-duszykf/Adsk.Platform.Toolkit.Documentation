---
sidebar_position: 1
title: Overview
slug: /intro
---

# Autodesk Platform Services SDK

:::warning Community SDK — Not an Official Autodesk Product
This is a **community-driven** SDK and is **not** the official Autodesk SDK. It was created to address practical gaps in developer experience and language coverage, not to create fragmentation. If the official SDK covers your use case, prefer it.

**Official Autodesk SDKs:**
- **npm (TypeScript/JavaScript):** [npmjs.com/~aps.sdk](https://www.npmjs.com/~aps.sdk)
- **NuGet (C#/.NET):** [nuget.org/profiles/APS.SDK](https://www.nuget.org/profiles/APS.SDK)
- **PyPI (Python):** [pypi.org/user/APS.SDK](https://pypi.org/user/APS.SDK/)
:::

A collection of **strongly typed** SDKs for [Autodesk Platform Services (APS)](https://aps.autodesk.com/), available in **C#**, **TypeScript**, and **Python**.

Each SDK features a **Fluent API** derived from the official [OpenAPI specifications](https://swagger.io/specification/) and generated using [Microsoft Kiota](https://learn.microsoft.com/en-us/openapi/kiota/overview), plus a set of **helper functions** designed to simplify common workflows.

## Key Features

### Fluent API

The SDK mirrors the REST API endpoint structure, making it intuitive and easy to map against the official APS documentation:

```
REST:  GET https://developer.api.autodesk.com / project / v1 / hubs
SDK:                            client.DataMgtApi . Project . V1 . Hubs . GetAsync()
```

### Helper Functions

Reduce boilerplate by using helper functions that combine multiple API calls into a single method:

- **Authentication**: Automatically create and refresh 2-legged tokens
- **Data Management**: Upload/download files, navigate folder hierarchies by path
- **Model Derivative**: Get large model trees with automatic polling
- **Model Properties**: Run queries and wait until processing completes

### Resilient HTTP Client

Built-in middleware handles common production concerns:

- **Automatic retry** with exponential backoff on transient failures
- **Rate-limit handling** with configurable request throttling
- **Error handling** with rich exception details including HTTP response context

## Available Services

| Service | C# (NuGet) | TypeScript (npm) | Python (PyPI) | Status |
|---------|-----------|-----------------|--------------|--------|
| Authentication | `Adsk.Platform.Authentication` | `@adsk-platform/authentication` | — | Stable |
| Data Management | `Adsk.Platform.DataManagement` | `@adsk-platform/data-management` | — | Stable |
| Model Derivative | `Adsk.Platform.ModelDerivative` | `@adsk-platform/model-derivative` | — | Stable |
| ACC File Management | `Adsk.Platform.ACC.FileManagement` | `@adsk-platform/acc-file-management` | `adsk-platform-acc` | Stable |
| ACC Data Connector | `Adsk.Platform.ACC.DataConnector` | `@adsk-platform/acc-data-connector` | — | Stable |
| ACC Model Properties | `Adsk.Platform.ACC.ModelProperties` | — | — | Stable |
| ACC RFIs | `Adsk.Platform.ACC.RFIs` | — | — | Stable |
| ACC Issues | `Adsk.Platform.ACC.Issues` | — | `adsk-platform-acc` | Stable |
| ACC Account Admin | `Adsk.Platform.ACC.AccountAdmin` | `@adsk-platform/acc-account-admin` | — | In Development |
| ACC Cost Management | `Adsk.Platform.ACC.CostManagement` | — | — | In Development |

## Architecture

The SDKs are generated with [Microsoft Kiota](https://learn.microsoft.com/en-us/openapi/kiota/overview), which provides:

- Full support for OpenAPI specifications — strongly typed request/response bodies, headers, query parameters, and path parameters
- Easy mapping between the API provider documentation and the SDK
- Error logging and recovery during SDK generation
- Selective endpoint inclusion for customized SDK generation
- Open-source and developed by Microsoft (used for the Microsoft Graph SDK)

```mermaid
flowchart LR
    A[OpenAPI Spec] --> B[Microsoft Kiota]
    B --> C[C# SDK]
    B --> D[TypeScript SDK]
    B --> E[Python SDK]
    C --> F[NuGet Package]
    D --> G[npm Package]
    E --> H[PyPI Package]
```

## Why This SDK?

:::info Not about fragmentation
This SDK was created to fill practical gaps — not to compete with or fragment the official Autodesk offerings.
:::

This project was born out of real-world needs encountered while working with Autodesk Platform Services:

- **Developer experience gaps** — The official SDKs don't always provide the level of type safety, IntelliSense support, or higher-level abstractions that developers expect from modern toolkits. This SDK offers a Fluent API that mirrors REST endpoints, full type coverage, and helper functions that combine multi-step workflows into single calls.

- **Missing language support** — At the time of creation, official SDKs were not available for all languages or all APS services. This project fills those gaps by generating SDKs from OpenAPI specs for C#, TypeScript, and Python using a single, consistent approach.

- **Teams building their own wrappers** — Both internal and external teams have been repeatedly building their own thin wrappers around the REST APIs wherever no official SDK exists. This SDK consolidates that effort into a shared, well-tested, and documented toolkit — reducing duplication and improving consistency.

- **Production-ready middleware** — Built-in retry logic, rate-limit handling, and error management are essential for production applications. This SDK ships with a resilient HTTP client out of the box, so teams don't need to reinvent these patterns.

If an official SDK covers your use case well, **use the official SDK**. This project is intended as a complement for scenarios where the official packages don't yet exist, lack certain features, or don't support your language.

## Why Kiota?

Compared to other SDK generators like [OpenAPI Generator](https://github.com/OpenAPITools/openapi-generator), [AutoRest](https://github.com/Azure/autorest), or [NSwag](https://github.com/RicoSuter/NSwag), Kiota offers:

- **Complete type coverage**: Request bodies, response bodies, headers, query & path parameters
- **Documentation mapping**: SDK structure mirrors REST endpoints for easy reference
- **Robustness**: Logs errors and continues during generation
- **Customization**: Selectively include/exclude endpoints
- **Proven at scale**: Powers the Microsoft Graph SDK (very large API surface)
- **Multi-language**: Generates C#, TypeScript, Python, Java, Go, and more from a single spec

## Next Steps

- [Quick Start](./getting-started/quick-start) — Get up and running in minutes
- [Installation](./getting-started/installation) — Install packages for your language
- [Authentication](./getting-started/authentication) — Set up authentication
