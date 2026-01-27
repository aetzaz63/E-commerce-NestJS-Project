export class CreateProductDto {
  name: string;
  price: number;
  description?: string;
  category: string;
  stock: number;
}

export class UpdateProductDto {
  name?: string;
  price?: number;
  description?: string;
  category?: string;
  stock?: number;
}