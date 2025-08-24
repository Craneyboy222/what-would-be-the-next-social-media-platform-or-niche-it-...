import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextInput, Button } from '../UI';

const orderSchema = z.object({
  orderId: z.string().min(1, 'Order ID is required'),
  customerName: z.string().min(1, 'Customer name is required'),
  quantity: z.number().min(1, 'Quantity must be at least 1')
});

interface OrderFormProps {}

const OrderForm: React.FC<OrderFormProps> = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(orderSchema)
  });

  const onSubmit = async (data: any) => {
    try {
      // API call to place an order
      console.log('Order Placed:', data);
    } catch (error) {
      alert('Failed to place order. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto p-4 border border-gray-200 rounded-md">
      <TextInput
        label="Order ID"
        aria-label="Order ID"
        {...register('orderId')}
        error={errors.orderId?.message}
      />
      <TextInput
        label="Customer Name"
        aria-label="Customer Name"
        {...register('customerName')}
        error={errors.customerName?.message}
      />
      <TextInput
        label="Quantity"
        type="number"
        aria-label="Quantity"
        {...register('quantity')}
        error={errors.quantity?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="mt-4 w-full">
        {isSubmitting ? 'Placing Order...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default OrderForm;