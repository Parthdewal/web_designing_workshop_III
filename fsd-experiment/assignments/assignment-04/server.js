const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema, GraphQLError } = require('graphql');

const app = express();

const schema = buildSchema(`
    enum SeatClass {
        SLEEPER
        AC_3
        AC_2
    }

    type Train {
        id: ID!
        trainNumber: String!
        name: String!
        source: String!
        destination: String!
        availableSeats: Int!
    }

    type Passenger {
        id: ID!
        name: String!
        age: Int!
        bookings: [Booking!]!
    }

    type Booking {
        pnr: String!
        train: Train!
        passenger: Passenger!
        seatClass: SeatClass!
        status: String!
    }

    input BookingInput {
        trainId: ID!
        passengerId: ID!
        seatClass: SeatClass!
    }

    type Query {
        searchTrains(source: String!, destination: String!): [Train!]!
        bookingByPNR(pnr: String!): Booking
    }

    type Mutation {
        bookTicket(input: BookingInput!): Booking!
        cancelTicket(pnr: String!): Booking!
    }
`);

const trains = [
    {
        id: '1',
        trainNumber: '12951',
        name: 'Mumbai Rajdhani',
        source: 'Delhi',
        destination: 'Mumbai',
        availableSeats: 3
    },
    {
        id: '2',
        trainNumber: '12002',
        name: 'Shatabdi Express',
        source: 'Delhi',
        destination: 'Bhopal',
        availableSeats: 0
    }
];

const passengers = [
    {
        id: '1',
        name: 'Parth',
        age: 21,
        bookings: []
    }
];

const bookings = [];
let seq = 100001;

const root = {
    searchTrains: ({ source, destination }) =>
        trains.filter(
            train =>
                train.source.toLowerCase() === source.toLowerCase() &&
                train.destination.toLowerCase() === destination.toLowerCase()
        ),

    bookingByPNR: ({ pnr }) =>
        bookings.find(booking => booking.pnr === pnr) || null,

    bookTicket: ({ input }) => {
        const train = trains.find(t => t.id === input.trainId);
        const passenger = passengers.find(p => p.id === input.passengerId);

        if (!train) throw new GraphQLError('Train not found');
        if (!passenger) throw new GraphQLError('Passenger not found');
        if (train.availableSeats <= 0) {
            throw new GraphQLError('No seats available');
        }

        train.availableSeats--;

        const booking = {
            pnr: String(seq++),
            train,
            passenger,
            seatClass: input.seatClass,
            status: 'CONFIRMED'
        };

        bookings.push(booking);
        passenger.bookings.push(booking);

        return booking;
    },

    cancelTicket: ({ pnr }) => {
        const booking = bookings.find(b => b.pnr === pnr);

        if (!booking) throw new GraphQLError('Booking not found');
        if (booking.status === 'CANCELLED') {
            throw new GraphQLError('Booking already cancelled');
        }

        booking.status = 'CANCELLED';
        booking.train.availableSeats++;

        return booking;
    }
};

app.use('/graphql', graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
}));

app.listen(3006, () => {
    console.log('Railway GraphiQL: http://localhost:3006/graphql');
});