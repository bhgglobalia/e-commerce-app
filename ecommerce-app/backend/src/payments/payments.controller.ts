import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { RetrievePaymentDto } from './dto/retrieve-payment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) { }

  @Post()
  @UseGuards(JwtAuthGuard)
  async createPaymentIntent(@Body() body: { amount: number }) {
    const paymentIntent = await this.paymentsService.createPaymentIntent(body.amount);
    return {
      clientSecret: paymentIntent.client_secret,
      id: paymentIntent.id,
    };
  }

  @Post('retrieve')
  async retrievePayment(@Body() body: RetrievePaymentDto) {
    const pi = await this.paymentsService.retrievePayment(body.paymentIntentId);
    return {
      status: pi.status,
      amount: pi.amount / 100,
      currency: pi.currency,
      id: pi.id,
    };
  }

  @Get('all')
  @UseGuards(JwtAuthGuard, AdminGuard)
  async getAllPayments() {
    return this.paymentsService.getAllPayments();
  }
}
