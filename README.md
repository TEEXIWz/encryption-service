# NestJS Encryption Service

## Setup Dependencies
```bash
npm install
```

## Run the application
```bash
npm run start
```

## Execute Unit Tests
```bash
npm run test
```

## API Documentation
Once the server is running, you can access the Swagger UI documentation to inspect and test the APIs:
http://localhost:3000/api-docs

## API Endpoints Spec
### POST /get-encrypt-data
Body: { "payload": "string (0-2000 chars)" }
Response: Encrypted AES Key (data1) and Encrypted Payload (data2).

### POST /get-decrypt-data
Body: { "data1": "string", "data2": "string" }
Response: The original decrypted payload.