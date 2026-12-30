use studentDB;

db.students.insertMany([
  { name: 'Diya Kapoor', age: 21, course: 'B.Tech CSE', email: 'diya@example.com' },
  { name: 'Kabir Malhotra', age: 19, course: 'B.Tech IT', email: 'kabir@example.com' },
  { name: 'Ishaan Verma', age: 22, course: 'B.Tech ECE', email: 'ishaan@example.com' },
  { name: 'Meera Nair', age: 20, course: 'B.Tech CSE', email: 'meera@example.com' },
  { name: 'Arjun Deshmukh', age: 24, course: 'MCA', email: 'arjun@example.com' }
]);

print('\n--- Students older than 20 ---');
db.students.find({ age: { $gt: 20 } }).pretty();

db.students.updateOne(
  { name: 'Kabir Malhotra' },
  { $set: { age: 21 } }
);
print('\n--- After updating Kabir Malhotra age to 21 ---');
db.students.find({ name: 'Kabir Malhotra' }).pretty();

db.students.deleteOne({ name: 'Arjun Deshmukh' });
print('\n--- Remaining students ---');
db.students.find().pretty();
