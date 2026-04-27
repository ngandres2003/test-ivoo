import { products } from "../data/products";

export const productResolvers = {
  Query: {
    // Resolver para obtener productos con filtros opcionales
    products: (_: any, { category, search }: { category?: string; search?: string }) => {
      let result = products;

      if (category) {
        result = result.filter(p => p.category === category);
      }

      if (search) {
        const term = search.toLowerCase();
        result = result.filter(
          p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)
        );
      }

      return result;
    },

    // Resolver para obtener un producto por su ID
    product: (_: any, { id }: { id: string }) => {
      return products.find(p => p.id === id) || null;
    }
  }
};
