export interface ISyncPaymentUseCase {
    execute(localOrderId: string, guestId: string): Promise<{ status: string }>;
}