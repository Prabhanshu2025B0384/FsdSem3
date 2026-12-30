const trains = [
  {
    id: '1',
    trainNumber: '12952',
    name: 'New Delhi Rajdhani',
    source: 'Delhi',
    destination: 'Mumbai',
    availableSeats: 4
  },
  {
    id: '2',
    trainNumber: '12260',
    name: 'Sealdah Duronto',
    source: 'Delhi',
    destination: 'Kolkata',
    availableSeats: 3
  },
  {
    id: '3',
    trainNumber: '12628',
    name: 'Karnataka Express',
    source: 'Delhi',
    destination: 'Bengaluru',
    availableSeats: 2
  },
  {
    id: '4',
    trainNumber: '12010',
    name: 'Ahmedabad Shatabdi',
    source: 'Mumbai',
    destination: 'Ahmedabad',
    availableSeats: 0
  }
];

const passengers = [
  { id: '1', name: 'Riya Kulkarni', age: 26 },
  { id: '2', name: 'Siddharth Menon', age: 31 },
  { id: '3', name: 'Neha Bansal', age: 22 }
];

const bookings = [
  {
    id: '1',
    pnr: 'PNR204501',
    trainId: '1',
    passengerId: '1',
    seatClass: 'AC_2',
    status: 'CONFIRMED'
  },
  {
    id: '2',
    pnr: 'PNR204502',
    trainId: '2',
    passengerId: '2',
    seatClass: 'AC_3',
    status: 'CONFIRMED'
  }
];

module.exports = { trains, passengers, bookings };
