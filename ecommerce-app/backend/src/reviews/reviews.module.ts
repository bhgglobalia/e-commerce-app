import { Module } from '@nestjs/common';
import { ReviewsController } from './reviews.controller';
import { ReviewsService } from './reviews.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './review.entity';
import { Product } from '../products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Review,Product])],
  controllers: [ReviewsController],
  providers: [ReviewsService]
})
export class ReviewsModule {}
