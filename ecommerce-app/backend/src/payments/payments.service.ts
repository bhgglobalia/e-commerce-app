import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';

@Injectable()
export class PaymentsService {
    private stripe: Stripe;

    constructor(
        private configService: ConfigService,
        @InjectRepository(Payment) private paymentRepo: Repository<Payment>
    ) {
        const secretKey = this.configService.get<string>('STRIPE_SECRET');
        if (!secretKey) throw new Error('Missing STRIPE_SECRET in env variables');

        this.stripe = new Stripe(secretKey, { apiVersion: '2025-08-27.basil' });
    }

    async createPaymentIntent(amount: number) {
  const paymentIntent = await this.stripe.paymentIntents.create({
    amount: amount * 100, // amount in cents
    currency: 'usd',
  });
  return paymentIntent;
}



    async retrievePayment(stripePaymentId: string) {
        const paymentIntent = await this.stripe.paymentIntents.retrieve(stripePaymentId);

        const payment = await this.paymentRepo.findOneBy({ stripePaymentId });
        if (payment) {
            payment.status = paymentIntent.status;
            await this.paymentRepo.save(payment);
        }

        return paymentIntent;
    }

    async getAllPayments() {
        return this.paymentRepo.find();
    }
}
