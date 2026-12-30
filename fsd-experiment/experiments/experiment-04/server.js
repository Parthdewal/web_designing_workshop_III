
const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();

const schema = buildSchema(`
    type Train {
        id: ID!
        name: String!
        source: String!
        destination: String!
        seats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerId: ID!
    }

    type Query {
        hello: String
        trains: [Train!]!
        booking(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

const trains = [
    {
        id: '1',
        name: 'Shatabdi Express',
        source: 'Delhi',
        destination: 'Chandigarh',
        seats: 5
    },
    {
        id: '2',
        name: 'Rajdhani Express',
        source: 'Delhi',
        destination: 'Mumbai',
        seats: 3
    }
];

const passengers = [
    { id: '1', name: 'Parth Dewal', age: 21 },
    { id: '2', name: 'Rahul Sharma', age: 22 }
];

const bookings = [];
let pnrCounter = 1001;

const root = {
    hello: () => 'Welcome to Railway GraphQL API!',

    trains: () => trains,

    booking: ({ pnr }) =>
        bookings.find(b => b.pnr === pnr) || null,

    bookTicket: ({ input }) => {
        const train = trains.find(t => t.id === input.trainId);
        const passenger = passengers.find(p => p.id === input.passengerId);

        if (!train) throw new Error('Train not found');
        if (!passenger) throw new Error('Passenger not found');
        if (train.seats <= 0) throw new Error('No seats available');

        train.seats--;

        const booking = {
            pnr: `PNR${pnrCounter++}`,
            train,
            passenger,
            status: 'CONFIRMED'
        };

        bookings.push(booking);
        return booking;
    },

    cancelTicket: ({ pnr }) => {
        const booking = bookings.find(b => b.pnr === pnr);

        if (!booking) throw new Error('Booking not found');
        if (booking.status === 'CANCELLED') {
            throw new Error('Already cancelled');
        }

        booking.status = 'CANCELLED';
        booking.train.seats++;

        return booking;
    }
};

app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
}));

app.listen(3000, () => {
    console.log('Railway GraphQL API running at http://localhost:3000/graphql');
});
