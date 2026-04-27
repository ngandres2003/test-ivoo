export type ProductCategory = "electronics" | "clothing" | "home" | "sports" | "beauty";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  stock: number;
  images: string[];
  rating: number;
  tags: string[];
}

export type CreateProductDTO = Omit<Product, "id" | "rating">;

export type UpdateProductDTO = Partial<CreateProductDTO>;