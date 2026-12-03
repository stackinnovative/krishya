import { injectable, inject } from "tsyringe";
import type { IOrderRepository } from "../repositories/order.repository.interface.js";
import type { OrderStatus } from "../types/order.type.js";
import type { IGetOrderStatusUseCase } from "./interfaces/get.order.status.use-case.interface.js";
import { CustomError } from "../../../core/errors/custom.error.js";
import { ResponseMessages } from "../../../core/constants/response.message.js";
import { HttpStatusCode } from "../../../core/constants/http.status.codes.js";

@injectable()
export class GetOrderStatusUseCase implements IGetOrderStatusUseCase {
    constructor(
        @inject("IOrderRepository")
        private readonly orderRepository: IOrderRepository) { }

    async execute(orderId: string, guestId: string): Promise<OrderStatus> {
        // Only the guest who placed the order can read its status.
        const status = await this.orderRepository.getOrderStatus(orderId, guestId);
        if (!status) {
            throw new CustomError(ResponseMessages.ORDER_NOT_FOUND, HttpStatusCode.NOT_FOUND);
        }
        return status;
    }
}