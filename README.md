# Wallet API

A simple wallet management API built with [NestJS](https://nestjs.com/) that allows you to manage customers, wallets, deposits, and transfers.

## Table of Contents

- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
  - [Customer Endpoints](#customer-endpoints)
  - [Wallet Endpoints](#wallet-endpoints)
- [Error Handling](#error-handling)
- [Data Models](#data-models)

---

## Getting Started

### Prerequisites

Make sure you have Node.js (v20+) installed.

**Option A: With NestJS CLI (recommended for development)**

```bash
# Install NestJS CLI globally
npm install -g @nestjs/cli
```

**Option B: Without NestJS CLI (run pre-built version)**

If you only have Node.js and don't want to install the NestJS CLI, you can run the pre-built application directly. See [Running from dist folder](#running-from-dist-folder) below.

### Installation

```bash
yarn install
```

### Running the Application

```bash
# Development
yarn start

# Development with watch mode (auto-reload on changes)
yarn start:dev

# Production mode
yarn start:prod
```

### Running from dist folder

If you prefer not to install the NestJS CLI, you can build and run the application directly with Node.js:

```bash
# 1. Install dependencies
yarn install

# 2. Build the application
yarn build

# 3. Run the compiled JavaScript directly
node dist/main.js
```

This compiles the TypeScript source to JavaScript in the `dist/` folder and runs it with Node.js.

### Running Tests

```bash
# Unit tests
yarn test

# Test coverage
yarn test:cov
```

The API runs on `http://localhost:3000` by default.

---

## API Documentation

### Customer Endpoints

#### Create Customer

Creates a new customer account with an auto-generated wallet and account number.

| Property | Value |
|----------|-------|
| **Method** | `POST` |
| **Path** | `/customer` |
| **Content-Type** | `application/json` |

**Request Body:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `name` | string | Yes | Min 2 characters |
| `surname` | string | Yes | Min 2 characters |
| `email` | string | Yes | Valid email format |

**Example Request:**

```bash
curl -X POST http://localhost:3000/customer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John",
    "surname": "Doe",
    "email": "john.doe@example.com"
  }'
```

**Example Response (201 Created):**

```json
{
    "id": "7df12953-d8ff-4822-86d8-87460bf35307",
    "name": "John",
    "surname": "Doe",
    "email": "john.doe@example.com",
    "walletId": "07aabdec-66b3-424e-8438-1960d61c51c0",
    "createdAt": "2026-05-21T11:57:17.892Z",
    "updatedAt": "2026-05-21T11:57:17.892Z",
    "wallet": {
        "id": "07aabdec-66b3-424e-8438-1960d61c51c0",
        "accountNumber": "6378926001",
        "balance": 0,
        "deposits": [],
        "transfers": [],
        "createdAt": "2026-05-21T11:57:17.892Z",
        "updatedAt": "2026-05-21T11:57:17.892Z"
    }
}
```

---

#### Get Customer by ID

Retrieves a customer by their unique ID.

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **Path** | `/customer/:id` |

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string (UUID) | The customer's unique identifier |

**Example Request:**

```bash
curl http://localhost:3000/customer/550e8400-e29b-41d4-a716-446655440000
```

**Example Response (200 OK):**

```json
{
    "id": "d83da7de-6ea2-4213-8155-33ea1d664812",
    "name": "John",
    "surname": "Doe",
    "email": "john.doe@example.com",
    "walletId": "a6744bf6-fd5a-4d5c-b8a8-42de031dd815",
    "createdAt": "2026-05-21T11:55:27.493Z",
    "updatedAt": "2026-05-21T11:55:27.493Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Customer with id 550e8400-e29b-41d4-a716-446655440000 not found",
  "error": "Not Found"
}
```

---

#### Get Customer by Account Number

Retrieves a customer by their account number.

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **Path** | `/customer/account/:accountNumber` |

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `accountNumber` | string | The customer's 10-digit account number |

**Example Request:**

```bash
curl http://localhost:3000/customer/account/1234567890
```

**Example Response (200 OK):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John",
  "surname": "Doe",
  "email": "john.doe@example.com",
  "walletId": "660e8400-e29b-41d4-a716-446655440001",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z",
  "wallet": {
    "id": "660e8400-e29b-41d4-a716-446655440001",
    "accountNumber": "1234567890",
    "balance": 100.50,
    "deposits": [],
    "transfers": [],
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

---

### Wallet Endpoints

#### Get Wallet by ID

Retrieves a wallet by its unique ID (without transaction history).

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **Path** | `/wallet/:walletId` |

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `walletId` | string (UUID) | The wallet's unique identifier |

**Example Request:**

```bash
curl http://localhost:3000/wallet/660e8400-e29b-41d4-a716-446655440001
```

**Example Response (200 OK):**

```json
{
    "id": "07aabdec-66b3-424e-8438-1960d61c51c0",
    "accountNumber": "6378926001",
    "balance": 160,
    "createdAt": "2026-05-21T11:57:17.892Z",
    "updatedAt": "2026-05-21T11:57:35.488Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Wallet with id 660e8400-e29b-41d4-a716-446655440001 not found",
  "error": "Not Found"
}
```

---

#### Get Wallet by Account Number

Retrieves a wallet by its account number (without transaction history).

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **Path** | `/wallet/account/:accountNumber` |

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `accountNumber` | string | The wallet's 10-digit account number |

**Example Request:**

```bash
curl http://localhost:3000/wallet/account/1234567890
```

**Example Response (200 OK):**

```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "accountNumber": "1234567890",
  "balance": 100.50,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Wallet with account number 1234567890 not found",
  "error": "Not Found"
}
```

---

#### Get Wallet Transactions

Retrieves a wallet with its complete transaction history (deposits and transfers).

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **Path** | `/wallet/:walletId/transactions` |

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `walletId` | string (UUID) | The wallet's unique identifier |

**Example Request:**

```bash
curl http://localhost:3000/wallet/660e8400-e29b-41d4-a716-446655440001/transactions
```

**Example Response (200 OK):**

```json
{
  "id": "660e8400-e29b-41d4-a716-446655440001",
  "accountNumber": "1234567890",
  "balance": 250.50,
  "deposits": [
    {
      "id": "770e8400-e29b-41d4-a716-446655440002",
      "amount": 200.00,
      "createdAt": "2024-01-15T10:35:00.000Z"
    },
    {
      "id": "770e8400-e29b-41d4-a716-446655440003",
      "amount": 100.50,
      "createdAt": "2024-01-15T11:00:00.000Z"
    }
  ],
  "transfers": [
    {
      "id": "880e8400-e29b-41d4-a716-446655440004",
      "fromAccount": "1234567890",
      "toAccount": "0987654321",
      "amount": 50.00,
      "createdAt": "2024-01-15T11:30:00.000Z"
    }
  ],
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:30:00.000Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Wallet with id 660e8400-e29b-41d4-a716-446655440001 not found",
  "error": "Not Found"
}
```

---

#### Create Deposit

Deposits funds into a wallet.

| Property | Value |
|----------|-------|
| **Method** | `POST` |
| **Path** | `/wallet/deposit` |
| **Content-Type** | `application/json` |

**Request Body:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `amount` | number | Yes | Positive number, minimum 0.01 |
| `accountNumber` | string | Yes | Non-empty string |

**Example Request:**

```bash
curl -X POST http://localhost:3000/wallet/deposit \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100.50,
    "accountNumber": "8395761544"
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "4b2e7921-685a-4e9b-80b5-b42126d56afb",
  "accountNumber": "8395761544",
  "amount": 100.50,
  "newBalance": 1400.50,
  "createdAt": "2024-01-15T10:35:00.000Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Account with number 1234567890 not found",
  "error": "Not Found"
}
```

---

#### Create Transfer

Transfers funds from one wallet to another.

| Property | Value |
|----------|-------|
| **Method** | `POST` |
| **Path** | `/wallet/transfer` |
| **Content-Type** | `application/json` |

**Request Body:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `amount` | number | Yes | Positive number, minimum 0.01 |
| `sourceAccountNumber` | string | Yes | Non-empty string (source account) |
| `targetAccountNumber` | string | Yes | Non-empty string (target account) |

**Example Request:**

```bash
curl -X POST http://localhost:3000/wallet/transfer \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50.00,
    "sourceAccountNumber": "1234567890",
    "targetAccountNumber": "0987654321"
  }'
```

**Example Response (201 Created):**

```json
{
  "id": "0759152f-b62c-4169-b3e6-0ff1de49265c",
  "amount": 50.00,
  "from": {
    "accountNumber": "1234567890",
    "name": "John",
    "surname": "Doe"
  },
  "to": {
    "accountNumber": "0987654321",
    "name": "Jane",
    "surname": "Smith"
  },
  "createdAt": "2024-01-15T11:30:00.000Z"
}
```

**Example Response (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Source account not found",
  "error": "Not Found"
}
```

**Example Response (400 Bad Request - Insufficient Funds):**

```json
{
  "statusCode": 400,
  "message": "Insufficient funds in account 1234567890",
  "error": "Bad Request"
}
```

---

## Error Handling

The API uses standard HTTP status codes and returns errors in the following format:

```json
{
  "statusCode": 400,
  "message": "Error description",
  "error": "Error Type"
}
```

### Common Status Codes

| Status Code | Description |
|-------------|-------------|
| `200` | Success |
| `201` | Created |
| `400` | Bad Request (validation errors, insufficient funds) |
| `404` | Not Found |
| `409` | Conflict (e.g., duplicate email) |

### Validation Errors

When validation fails, the API returns a `400 Bad Request` with details:

```json
{
  "statusCode": 400,
  "message": [
    "Name is required",
    "Name must be at least 2 characters long",
    "Please provide a valid email address"
  ],
  "error": "Bad Request"
}
```

---

## Data Models

### Customer

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `name` | string | Customer's first name |
| `surname` | string | Customer's last name |
| `email` | string | Customer's email address |
| `walletId` | string (UUID) | Reference to customer's wallet |
| `createdAt` | string (ISO 8601) | Creation timestamp |
| `updatedAt` | string (ISO 8601) | Last update timestamp |

### Wallet

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `accountNumber` | string | 10-digit account number |
| `balance` | number | Current account balance |
| `deposits` | Deposit[] | List of deposits (included in transactions endpoint) |
| `transfers` | Transfer[] | List of transfers (included in transactions endpoint) |
| `createdAt` | string (ISO 8601) | Creation timestamp |
| `updatedAt` | string (ISO 8601) | Last update timestamp |

### Deposit

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `amount` | number | Deposit amount |
| `createdAt` | string (ISO 8601) | Creation timestamp |

### Transfer

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `fromAccount` | string | Source account number |
| `toAccount` | string | Target account number |
| `amount` | number | Transfer amount |
| `createdAt` | string (ISO 8601) | Creation timestamp |

---
