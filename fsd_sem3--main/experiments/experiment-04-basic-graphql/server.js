const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');

const app = express();
const PORT = process.env.PORT || 4000;

const members = [
  { id: '1', name: 'Meera Nair', role: 'Student' },
  { id: '2', name: 'Vikram Joshi', role: 'Mentor' },
  { id: '3', name: 'Ananya Rao', role: 'Developer' }
];

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    role: String!
  }

  type Query {
    hello: String
    users: [User]
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, role: String!): User
  }
`);

const rootValue = {
  hello: () => 'Hello World from GraphQL!',
  users: () => members,
  user: ({ id }) => members.find((member) => member.id === id) || null,
  addUser: ({ name, role }) => {
    const newMember = {
      id: String(members.length + 1),
      name: name.trim(),
      role: role.trim()
    };
    members.push(newMember);
    return newMember;
  }
};

app.use(
  '/graphql',
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true
  })
);

app.get('/', (req, res) => {
  res.send('GraphQL API ready. Open <a href="/graphql">/graphql</a> to run queries.');
});

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
