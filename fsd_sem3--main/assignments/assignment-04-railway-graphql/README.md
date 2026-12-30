# Assignment 4: Railway Ticket Booking GraphQL API

A multi-relational GraphQL API built with Express and `express-graphql` for managing trains, passengers, and ticket bookings.

## Setup & Run

```bash
npm install
npm start
```

Open **http://localhost:4000/graphql** to use GraphiQL.

## Schema Highlights

- **Enum `SeatClass`:** `SLEEPER`, `AC_3`, `AC_2`
- **Input `BookingInput`:** `trainId`, `passengerId`, `seatClass`
- **Types:** `Train`, `Passenger` (with nested `bookings`), `Booking` (`id`, `pnr`, nested `train`, nested `passenger`, `seatClass`, `status`)

## Example Operations

### Search Trains
```graphql
query {
  searchTrains(source: "Delhi", destination: "Mumbai") {
    id
    trainNumber
    name
    availableSeats
  }
}
```

### Booking by PNR
```graphql
query {
  bookingByPNR(pnr: "PNR204501") {
    id
    pnr
    seatClass
    status
    train { name trainNumber }
    passenger { name age }
  }
}
```

### Book & Cancel Ticket
```graphql
mutation {
  bookTicket(input: { trainId: "1", passengerId: "3", seatClass: AC_3 }) {
    id
    pnr
    status
    train { name availableSeats }
  }
}
```

```graphql
mutation {
  cancelTicket(pnr: "PNR204501") {
    id
    pnr
    status
    train { name availableSeats }
  }
}
```
