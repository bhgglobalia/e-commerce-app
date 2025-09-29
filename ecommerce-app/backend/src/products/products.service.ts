import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductsService {
    constructor(
        @InjectRepository(Product)
        private productsRepo: Repository<Product>
    ) {}

    async create(data: Partial<Product>): Promise<Product> {
        const categoryTaxMap: Record<string, number> = {
            electronics: 18,
            cosmetics: 12,
            fashion: 5,
            default: 0,
        };

        const categoryKey = data.category?.toLowerCase() ?? 'default';
        data.tax = categoryTaxMap[categoryKey] ?? categoryTaxMap.default;

        const product = this.productsRepo.create(data);
        return this.productsRepo.save(product);
    }

    async findAll(): Promise<Product[]> {
        return this.productsRepo.find();
    }

    async findOne(id: string): Promise<Product> {
        const product = await this.productsRepo.findOne({ where: { id } });
        if (!product) throw new NotFoundException('Product not found');
        return product;
    }

    async update(id: string, updateData: Partial<Product>): Promise<Product> {
        const product = await this.findOne(id);
        Object.assign(product, updateData);

        if (updateData.category) {
            const categoryTaxMap: Record<string, number> = {
                electronics: 18,
                cosmetics: 12,
                fashion: 5,
                default: 0,
            };
            const categoryKey = updateData.category.toLowerCase();
            product.tax = categoryTaxMap[categoryKey] ?? categoryTaxMap.default;
        }

        return this.productsRepo.save(product);
    }

    async remove(id: string): Promise<{ message: string }> {
        const product = await this.findOne(id);
        await this.productsRepo.remove(product);
        return { message: "Product deleted successfully" };
    }

    async searchProducts(
        keyword?: string,
        category?: string,
        minPrice?: number,
        maxPrice?: number,
        onlyAvailable?: boolean
    ): Promise<Product[]> {
        const query = this.productsRepo.createQueryBuilder('product');

        if (keyword) {
            query.andWhere('LOWER(product.name) LIKE LOWER(:keyword)', { keyword: `%${keyword}%` });
        }

        if (category) {
            query.andWhere('product.category = :category', { category });
        }

        if (minPrice !== undefined) {
            query.andWhere('product.price >= :minPrice', { minPrice });
        }

        if (maxPrice !== undefined) {
            query.andWhere('product.price <= :maxPrice', { maxPrice });
        }

        if (onlyAvailable !== undefined) {
            query.andWhere('product.isAvailable = :isAvailable', { isAvailable: onlyAvailable });
        }

        return query.getMany();
    }
}
