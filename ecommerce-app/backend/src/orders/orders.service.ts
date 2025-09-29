import { Injectable, NotFoundException, ForbiddenException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { OrderItem } from './order-item.entity';
import { User } from '../users/user.entity';
import { CartsService } from '../carts/carts.service';
import { OrdersGateway } from './orders.gateway';



@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private ordersRepo: Repository<Order>,
    @InjectRepository(OrderItem) private orderItemsRepo: Repository<OrderItem>,
    private cartsService: CartsService,
    private ordersGateway: OrdersGateway,

  ) { }

 async createOrder(user: User): Promise<Order> {
  const cart = await this.cartsService.getCart(user.id);
  if (!cart || !cart.items.length) throw new NotFoundException('Cart is empty');

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + (item.product?.price ?? 0) * item.quantity,
    0,
  );

  const order = this.ordersRepo.create({
    user,
    totalPrice,
    status: OrderStatus.PENDING,
  });

  const savedOrder = await this.ordersRepo.save(order);

  const orderItems = cart.items.map((item) =>
    this.orderItemsRepo.create({
      order: savedOrder,
      product: item.product,
      quantity: item.quantity,
      priceAtPurchase: item.product?.price ?? 0,
    }),
  );

  await this.orderItemsRepo.save(orderItems);
  savedOrder.items = orderItems;

  await this.cartsService.clearCart(user.id);

  // Emit new order to admin dashboard
  this.ordersGateway.emitOrderCreated(savedOrder);

  return savedOrder;
}


  async getOrderByIdForSocket(orderId: string) {
    return this.ordersRepo.findOne({
      where: { id: orderId },
      relations: ['items', 'items.product', 'user'],
    });
  }


  async getOrders(user: User, isAdmin = false): Promise<Order[]> {
    if (isAdmin) {
      return this.ordersRepo.find({ relations: ['items', 'items.product', 'user'] });
    } else {
      return this.ordersRepo.find({
        where: { user: { id: user.id } },
        relations: ['items', 'items.product'],
      });
    }
  }

  async getOrderById(user: User, orderId: string): Promise<Order> {
    const order = await this.ordersRepo.findOne({
      where: { id: orderId },
      relations: ['items', 'items.product', 'user'],
    });

    if (!order) throw new NotFoundException('Order not found');

    if (user.role !== 'admin' && order.user.id !== user.id) {
      throw new ForbiddenException('Access denied');
    }

    return order;
  }

 async updateOrderStatus(user: User, orderId: string, status: string): Promise<Order> {
  if (user.role !== 'admin') {
    throw new ForbiddenException('Only admins can update order status');
  }

  const order = await this.ordersRepo.findOne({
    where: { id: orderId },
    relations: ['items', 'items.product', 'user'],
  });

  if (!order) throw new NotFoundException('Order not found');

  order.status = status as OrderStatus;
  const updatedOrder = await this.ordersRepo.save(order);

  // Emit full updated order to clients
  const fullOrder = await this.getOrderByIdForSocket(orderId);
  if (fullOrder) {
    this.ordersGateway.emitOrderUpdated(fullOrder);
  }

  return updatedOrder;
}


}
