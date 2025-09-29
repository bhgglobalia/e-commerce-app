import { Controller, Get, Post, Patch, Param, Req, UseGuards, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { OrdersService } from './orders.service';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) { }

  @Post()
  async create(@Req() req) {
    return this.ordersService.createOrder(req.user);
  }

  @Get()
  async findAll(@Req() req) {
    const isAdmin = req.user.role === 'admin';
    return this.ordersService.getOrders(req.user, isAdmin);
  }

  @Get(':id')
  async findOne(@Req() req, @Param('id') id: string) {
    return this.ordersService.getOrderById(req.user, id);
  }

  @Patch(':id/status')
  async updateStatus(@Req() req, @Param('id') id: string, @Body('status') status: string) {
    return this.ordersService.updateOrderStatus(req.user, id, status);
  }

}
