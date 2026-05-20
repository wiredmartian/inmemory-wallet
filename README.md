# Wallet API

A simple wallet management API built with [NestJS](https://nestjs.com/) that allows you to manage customers, deposits, and transfers.

## Table of Contents

- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
  - [Customer Endpoints](#customer-endpoints)
  - [Deposit Endpoints](#deposit-endpoints)
  - [Transfer Endpoints](#transfer-endpoints)
- [Error Handling](#error-handling)

---

## Getting Started

### Installation

```bash
yarn install
```

### Running the Application

```bash
# Development
yarn start
```

### Running Tests

```bash
# Unit tests
yarn run test

```

The API runs on `http://localhost:3000` by default.

---

## API Documentation

### Customer Endpoints

#### Create Customer

Creates a new customer account with an auto-generated account number.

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
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John",
  "surname": "Doe",
  "email": "john.doe@example.com",
  "balance": 0,
  "accountNumber": "1234567890",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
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
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "John",
  "surname": "Doe",
  "email": "john.doe@example.com",
  "balance": 100.50,
  "accountNumber": "1234567890",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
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
  "balance": 100.50,
  "accountNumber": "1234567890",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T11:00:00.000Z"
}
```

---

### Deposit Endpoints

#### Create Deposit

Deposits funds into a customer's account.

| Property | Value |
|----------|-------|
| **Method** | `POST` |
| **Path** | `/deposit` |
| **Content-Type** | `application/json` |

**Request Body:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `amount` | number | Yes | Positive number, minimum 0.01 |
| `accountNumber` | string | Yes | Non-empty string |

**Example Request:**

```bash
curl -X POST http://localhost:3000/deposit \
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
    "amount": 900,
    "newBalance": 1400,
    "createdAt": "2026-05-20T18:48:18.148Z"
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

### Transfer Endpoints

#### Create Transfer

Transfers funds from one account to another.

| Property | Value |
|----------|-------|
| **Method** | `POST` |
| **Path** | `/transfer` |
| **Content-Type** | `application/json` |

**Request Body:**

| Field | Type | Required | Validation |
|-------|------|----------|------------|
| `amount` | number | Yes | Positive number, minimum 0.01 |
| `sourceNumber` | string | Yes | Non-empty string (source account) |
| `targetNumber` | string | Yes | Non-empty string (target account) |

**Example Request:**

```bash
curl -X POST http://localhost:3000/transfer \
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
    "amount": 150,
    "from": {
        "accountNumber": "6141207648",
        "name": "John",
        "surname": "Doe"
    },
    "to": {
        "accountNumber": "6644202690",
        "name": "John",
        "surname": "Smith"
    },
    "createdAt": "2026-05-20T19:18:27.330Z"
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
    "message": "Insufficient funds in account 7343894423",
    "error": "Bad Request",
    "statusCode": 400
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
| `balance` | number | Current account balance |
| `accountNumber` | string | 10-digit account number |
| `createdAt` | string (ISO 8601) | Creation timestamp |
| `updatedAt` | string (ISO 8601) | Last update timestamp |

### Deposit

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `accountNumber` | string | Target account number |
| `amount` | number | Deposit amount |
| `createdAt` | string (ISO 8601) | Creation timestamp |

### Transfer

| Field | Type | Description |
|-------|------|-------------|
| `id` | string (UUID) | Unique identifier |
| `fromAccountNumber` | string | Source account number |
| `toAccountNumber` | string | Target account number |
| `amount` | number | Transfer amount |
| `createdAt` | string (ISO 8601) | Creation timestamp |

---
