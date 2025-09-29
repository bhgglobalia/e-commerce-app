import { Body, Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  // Create review (customer)
  @UseGuards(JwtAuthGuard)
  @Post(':productId')
  async createReview(
    @Param('productId') productId: string,
    @Body('comment') comment: string,
    @Body('rating') rating: number,
    @Body() body: any,
    @Req() req: any
  ) {
    return this.reviewsService.createReview(req.user, productId, comment, rating);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':productId')
  async getReviews(@Param('productId') productId: string) {
    const reviews = await this.reviewsService.getReviewForProduct(productId);
    const avgRating = await this.reviewsService.getAverageRating(productId);
    return { reviews, averageRating: avgRating };
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get('admin/all')
  async getAllReviews() {
    return this.reviewsService.getAllReviews();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Post(':id/reply')
  async replyToReview(@Param('id') id: string, @Body('reply') reply: string) {
    return this.reviewsService.replyToReview(id, reply);
  }
}
