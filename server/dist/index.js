import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.ts";
import db from "./_db.ts";
const resolvers = {
    Query: {
        games: () => db.games,
        reviews: () => db.reviews,
        authors: () => db.authors,
    },
};
// server setup
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
// typeDefs -- definiations of typs pof data, relaionship with all types, types of querie -? all combine toi amke a schema
// resolvers
// schema - sghape of graph  and teh data available on it(similar to data in database) cna be diffenret bcoz it is b/w the clinet side frontend and the
// start the server
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`Server running on ${url}`);
