import { forwardRef, Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartsModule } from '../carts/carts.module';
import { UsersModule } from '../users/users.module';
import { OrdersGateway } from './orders.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem]),
    UsersModule,
    forwardRef(()=>CartsModule)
  ],
  controllers: [OrdersController],
  providers: [OrdersService,OrdersGateway]
})
export class OrdersModule { }
