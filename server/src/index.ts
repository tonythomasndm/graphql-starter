import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema";
import db from "./_db";

const resolvers = {
  Query: {
    games: () => db.games,
    reviews: () => db.reviews,
    authors: () => db.authors,
    review: (_, args) => db.reviews.find((review) => review.id === args.id),
    game: (_, args) => db.games.find((game) => game.id === args.id),
    author: (_, args) => db.authors.find((author) => author.id === args.id),
  },
  Game: {
    reviews: (parent) =>
      db.reviews.filter((review) => review.game_id === parent.id),
  },
  Author: {
    reviews: (parent) => db.reviews.filter((review) => review.author_id === parent.id)
  },
  Review: {
    game: (parent) => db.games.find((game) => game.id === parent.game_id),
    author: (parent) => db.authors.find((author) => author.id === parent.author_id)
  },
  Mutation: {
    deleteGame: (_,args) => db.games = db.games.filter((game) => game.id !== args.id),
    addGame: (_,args) => {
      const newGame = {...args.newGame, id: Math.floor(Math.random()*10000).toString()}
      db.games.push(newGame);
      return newGame;
    },
    updateGame: (_,args) => {db.games.map((game)=> {
      if(game.id === args.id) {
        return {...game, ...args.edits}
      }})
      return db.games.find((game) => game.id === args.id)
    }
  }
};

// resolver chaining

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
