import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';
import { OrdersService } from './orders.service';
import { forwardRef, Inject } from '@nestjs/common';

@WebSocketGateway({ cors: true })
export class OrdersGateway {
  @WebSocketServer()
  server: Server;

  constructor(
    @Inject(forwardRef(() => OrdersService))
    private ordersService: OrdersService,
  ) {}

  emitOrderCreated(order: any) {
    this.server.emit('orderCreated', order);
  }

  emitOrderUpdated(order: any) {
    this.server.emit('orderUpdated', order);
  }
}
