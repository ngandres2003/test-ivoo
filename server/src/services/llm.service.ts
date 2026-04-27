import { Product } from "../types/ecommerce";

export class LLMService {

    static async generateDescription(product: Product): Promise<{ description: string; tokensUsed: number }> {
        const prompt = `
            Actúa como un experto en copywriting para ecommerce.
            Genera una descripción atractiva y optimizada para conversión para el siguiente producto:
            - Nombre: ${product.name}
            - Categoría: ${product.category}
            - Precio: ${product.price}
            - Tags: ${product.tags.join(", ")}

            La descripción debe ser persuasiva, resaltar los beneficios y tener un tono profesional pero cercano.
            Máximo 150 caracteres.
        `;

        // Simulamos la llamada a la API 
        //
        /*
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-4o',
                messages: [{ role: 'user', content: prompt }]
            })
        });
        const data = await response.json();
        return {
            description: data.choices[0].message.content,
            tokensUsed: data.usage.total_tokens
        };
        */

        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    description: `¡Descubre el nuevo ${product.name}! El complemento perfecto en la categoría ${product.category}. Calidad premium por solo ${product.price}. #TopVentas`,
                    tokensUsed: 45
                });
            }, 1000);
        });
    }
}
