# Node-Mongo

Interactive CLI over MongoDB, written in TypeScript. Built as a university assignment to practice layered architecture on top of a document database: a small sales domain (clients, districts, products, purchases) driven from an `inquirer` prompt.

## Architecture

```
app.ts                   entry point and menu loop
app/domain/              entities and their shapes
app/repositories/        data access, one per collection
app/services/            business rules on top of the repositories
app/servicesResolver.ts  wiring — resolves services and their dependencies
db/mongo.ts              connection handling
```

Each collection has its own domain / repository / service triplet, so persistence stays isolated from the rules that use it.

## Stack

TypeScript · Node.js · MongoDB · Mongoose · Inquirer · ts-node

## Requirements

- Node v22
- MongoDB v8 (running locally or reachable via the connection string)

## Running it

```bash
cp .env.template .env   # set your MongoDB connection string
npm install
npm start
```

`npm start` runs `app.ts` through `ts-node` and drops you into the interactive menu.
