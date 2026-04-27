import { Router, Request, Response } from "express";
import { randomUUID } from "crypto";
import { Product, ProductCategory } from "../types/ecommerce";
import { validateProduct } from "../middleware/validateProduct";
import { LLMService } from "../services/llm.service";
type CreateProductDTO = Omit<Product, "id" | "rating">;

type UpdateProductDTO = Partial<CreateProductDTO>;

const router = Router();

let products: Product[] = [
    { id: "1", name: "MacBook Pro 16", description: "Laptop para desarrolladores", price: 250000, category: "electronics", stock: 15, images: [], rating: 4.9, tags: ["apple", "laptop"] },
    { id: "2", name: "Auriculares Sony WH-1000XM5", description: "Cancelación de ruido líder en la industria", price: 35000, category: "electronics", stock: 30, images: [], rating: 4.8, tags: ["audio", "bluetooth"] },
    { id: "3", name: "Monitor Dell UltraSharp 27", description: "Monitor 4K USB-C", price: 60000, category: "electronics", stock: 20, images: [], rating: 4.7, tags: ["monitor", "4k"] },
    { id: "4", name: "Camiseta de Algodón Orgánico", description: "Camiseta básica negra", price: 2500, category: "clothing", stock: 100, images: [], rating: 4.5, tags: ["ropa", "básico"] },
    { id: "5", name: "Set de Mancuernas Ajustables", description: "Hasta 24kg por mancuerna", price: 15000, category: "sports", stock: 10, images: [], rating: 4.6, tags: ["fitness", "gym"] },
    { id: "6", name: "Cafetera Espresso", description: "Bomba de 20 bares", price: 12000, category: "home", stock: 25, images: [], rating: 4.4, tags: ["cocina", "cafe"] }
];


router.get("/", (
    req: Request<{}, any, any, { category?: string; search?: string }>,
    res: Response
): any => {
    const { category, search } = req.query;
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

    return res.json({ data: result });
});


router.get("/:id", (
    req: Request<{ id: string }>,
    res: Response
): any => {
    const product = products.find(p => p.id === req.params.id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.json({ data: product });
});


//Aplicado el middleware validateProduct al post
router.post("/", validateProduct, (
    req: Request<{}, any, CreateProductDTO>,
    res: Response
): any => {
    const newProduct: Product = {
        ...req.body,
        id: randomUUID(),
        rating: 0 // Valor por defecto al crear
    };

    products.push(newProduct);
    return res.status(201).json({ data: newProduct });
});


router.patch("/:id", (
    req: Request<{ id: string }, any, UpdateProductDTO>,
    res: Response
): any => {
    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    products[index] = { ...products[index], ...req.body };

    return res.json({ data: products[index] });
});


router.delete("/:id", (
    req: Request<{ id: string }>,
    res: Response
): any => {
    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: "Product not found" });
    }

    products.splice(index, 1);
    return res.status(204).send(); // 204 No Content indica éxito sin body de respuesta
});


router.get("/:id/related", (
    req: Request<{ id: string }>,
    res: Response
): any => {
    const targetProduct = products.find(p => p.id === req.params.id);

    if (!targetProduct) {
        return res.status(404).json({ error: "Product not found" });
    }

    const related = products
        .filter(p => p.category === targetProduct.category && p.id !== targetProduct.id)
        .slice(0, 3); // Máximo 3 productos

    return res.json({ data: related });
});

router.post("/:id/generate-description", async (
    req: Request<{ id: string }>,
    res: Response
): Promise<any> => {
    const productId = req.params.id;
    const product = products.find(p => p.id === productId);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    try {
        const { description, tokensUsed } = await LLMService.generateDescription(product);

        product.description = description;

        return res.status(200).json({
            productId,
            description,
            tokensUsed
        });
    } catch (error) {
        console.error("Error generating description:", error);
        return res.status(500).json({ error: "Failed to generate description" });
    }
});

export default router;
