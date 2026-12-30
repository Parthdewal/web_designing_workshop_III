# Assignment 04: Railway Ticket Booking GraphQL API

## Aim
To develop a Railway Ticket Booking API using GraphQL and Node.js.

## Technologies Used
- Node.js
- Express.js
- GraphQL
- express-graphql
- JavaScript

## Features
1. Search trains by source and destination.
2. Book railway tickets.
3. Generate unique PNR numbers.
4. Retrieve booking details using PNR.
5. Cancel tickets.
6. Restore available seats after cancellation.

## GraphQL Operations
1. searchTrains - Search trains by route.
2. bookTicket - Book a railway ticket.
3. bookingByPNR - Retrieve booking details.
4. cancelTicket - Cancel an existing booking.

## Testing
- Successfully searched for trains from Delhi to Mumbai.
- Booked a ticket for passenger Parth.
- Generated PNR 100001.
- Retrieved booking details using the PNR.
- Cancelled the ticket successfully.
- Verified that available seats were restored from 2 to 3.

## Result
Successfully developed and tested a Railway Ticket Booking GraphQL API supporting train search, ticket booking, PNR lookup and cancellation.