import Stripe from 'stripe';
import logger from '../utils/logger';

const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

class PaymentService {
  async createCharge(amount: number, currency: string, source: string): Promise<any> {
    try {
      const charge = await stripe.charges.create({
        amount,
        currency,
        source
      });
      logger.info('Charge created successfully');
      return charge;
    } catch (error) {
      logger.error('Error creating charge: ', error);
      throw error;
    }
  }

  async refundCharge(chargeId: string): Promise<any> {
    try {
      const refund = await stripe.refunds.create({ charge: chargeId });
      logger.info('Charge refunded successfully');
      return refund;
    } catch (error) {
      logger.error('Error refunding charge: ', error);
      throw error;
    }
  }
}

export default new PaymentService();