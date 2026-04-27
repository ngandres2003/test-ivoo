import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import productRouter from './src/routes/product';
import { productResolvers } from './src/resolvers/product.resolver';
const app = express();
const PORT = process.env.PORT || 3000;

// 1. Definición del Schema (SDL)
const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    description: String!
    price: Float!
    category: String!
    stock: Int!
    rating: Float!
    tags: [String!]!
  }

  type Query {
    products(category: String, search: String): [Product!]!
    product(id: ID!): Product
  }
`;

// 2. Configuración de Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers: productResolvers,
});

// 3. Función para iniciar ambos servidores
async function startServer() {
  await server.start();

  // Middlewares básicos
  app.use(cors());
  app.use(express.json());

  // 4. Middleware de Apollo en la ruta /graphql
  app.use('/graphql', expressMiddleware(server) as any);

  // 5. Rutas REST tradicionales
  app.use('/api/products', productRouter);

  app.get('/', (req, res) => {
    res.send('API REST & GraphQL is running...');
  });

  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}`);
    console.log(`📊 GraphQL endpoint: http://localhost:${PORT}/graphql`);
  });
}

startServer().catch((err) => console.error('Error starting server:', err));
