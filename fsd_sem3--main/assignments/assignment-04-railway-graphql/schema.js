const {
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLSchema,
  GraphQLString,
  GraphQLInt,
  GraphQLID,
  GraphQLList,
  GraphQLNonNull
} = require('graphql');
const { trains, passengers, bookings } = require('./data');

function generateUniquePNR() {
  const digits = Math.floor(100000 + Math.random() * 900000);
  const pnr = `PNR${digits}`;
  return bookings.some((booking) => booking.pnr === pnr) ? generateUniquePNR() : pnr;
}

const SeatClassEnum = new GraphQLEnumType({
  name: 'SeatClass',
  values: {
    SLEEPER: { value: 'SLEEPER' },
    AC_3: { value: 'AC_3' },
    AC_2: { value: 'AC_2' }
  }
});

const TrainType = new GraphQLObjectType({
  name: 'Train',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) }
  })
});

const PassengerType = new GraphQLObjectType({
  name: 'Passenger',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLList(BookingType),
      resolve: (parent) => bookings.filter((booking) => booking.passengerId === parent.id)
    }
  })
});

const BookingType = new GraphQLObjectType({
  name: 'Booking',
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: TrainType,
      resolve: (parent) => trains.find((train) => train.id === parent.trainId)
    },
    passenger: {
      type: PassengerType,
      resolve: (parent) => passengers.find((passenger) => passenger.id === parent.passengerId)
    },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(GraphQLString) }
  })
});

const BookingInputType = new GraphQLInputObjectType({
  name: 'BookingInput',
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) }
  }
});

const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    searchTrains: {
      type: new GraphQLList(TrainType),
      args: {
        source: { type: new GraphQLNonNull(GraphQLString) },
        destination: { type: new GraphQLNonNull(GraphQLString) }
      },
      resolve: (_, { source, destination }) => {
        const src = source.trim().toLowerCase();
        const dest = destination.trim().toLowerCase();
        return trains.filter(
          (train) =>
            train.source.toLowerCase() === src &&
            train.destination.toLowerCase() === dest
        );
      }
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) }
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((item) => item.pnr === pnr.trim());
        if (!booking) {
          throw new Error(`No booking found with PNR "${pnr}".`);
        }
        return booking;
      }
    },
    trains: {
      type: new GraphQLList(TrainType),
      resolve: () => trains
    },
    passengers: {
      type: new GraphQLList(PassengerType),
      resolve: () => passengers
    },
    bookings: {
      type: new GraphQLList(BookingType),
      resolve: () => bookings
    }
  }
});

const RootMutation = new GraphQLObjectType({
  name: 'Mutation',
  fields: {
    bookTicket: {
      type: BookingType,
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) }
      },
      resolve: (_, { input }) => {
        const { trainId, passengerId, seatClass } = input;

        const train = trains.find((item) => item.id === trainId);
        if (!train) {
          throw new Error(`Train with ID "${trainId}" not found.`);
        }

        const passenger = passengers.find((item) => item.id === passengerId);
        if (!passenger) {
          throw new Error(`Passenger with ID "${passengerId}" not found.`);
        }

        if (train.availableSeats <= 0) {
          throw new Error(`No seats available on ${train.name} (${train.trainNumber}).`);
        }

        train.availableSeats -= 1;

        const newBooking = {
          id: String(bookings.length + 1),
          pnr: generateUniquePNR(),
          trainId: train.id,
          passengerId: passenger.id,
          seatClass,
          status: 'CONFIRMED'
        };

        bookings.push(newBooking);
        return newBooking;
      }
    },
    cancelTicket: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) }
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find((item) => item.pnr === pnr.trim());
        if (!booking) {
          throw new Error(`No booking found with PNR "${pnr}".`);
        }

        if (booking.status === 'CANCELLED') {
          throw new Error(`Booking "${pnr}" is already cancelled.`);
        }

        booking.status = 'CANCELLED';

        const train = trains.find((item) => item.id === booking.trainId);
        if (train) {
          train.availableSeats += 1;
        }

        return booking;
      }
    }
  }
});

module.exports = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation
});
