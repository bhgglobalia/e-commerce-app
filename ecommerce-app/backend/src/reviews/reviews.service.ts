import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './review.entity';
import { Product } from '../products/product.entity';
import { User } from '../users/user.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private reviewsRepo: Repository<Review>,
    @InjectRepository(Product) private productsRepo: Repository<Product>
  ) {}

  async createReview(user: User, productId: string, comment: string, rating: number): Promise<Review> {
    const product = await this.productsRepo.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');

    const review = this.reviewsRepo.create({ user, product, comment, rating });
    return this.reviewsRepo.save(review);
  }

  async getReviewForProduct(productId: string): Promise<Review[]> {
    return this.reviewsRepo.find({
      where: { product: { id: productId } },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async getAverageRating(productId: string): Promise<number> {
    const reviews = await this.reviewsRepo.find({ where: { product: { id: productId } } });
    if (!reviews.length) return 0;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return total / reviews.length;
  }

  async getAllReviews(): Promise<Review[]> {
    return this.reviewsRepo.find({ relations: ['user', 'product'], order: { createdAt: 'DESC' } });
  }

  async replyToReview(reviewId: string, reply: string): Promise<Review> {
    const review = await this.reviewsRepo.findOne({ where: { id: reviewId } });
    if (!review) throw new NotFoundException('Review not found');
    review.reply = reply;
    return this.reviewsRepo.save(review);
  }
}
