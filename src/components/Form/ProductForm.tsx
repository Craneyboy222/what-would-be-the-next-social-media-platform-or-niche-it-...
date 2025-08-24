import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextInput, TextArea, Button } from '../UI';

const productSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  description: z.string().min(5, 'Description must be at least 5 characters'),
  price: z.number().min(0, 'Price must be a positive number')
});

interface ProductFormProps {}

const ProductForm: React.FC<ProductFormProps> = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(productSchema)
  });

  const onSubmit = async (data: any) => {
    try {
      // API call to create a product
      console.log('Product Created:', data);
    } catch (error) {
      alert('Failed to create product. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto p-4 border border-gray-200 rounded-md">
      <TextInput
        label="Product Name"
        aria-label="Product Name"
        {...register('name')}
        error={errors.name?.message}
      />
      <TextArea
        label="Description"
        aria-label="Description"
        {...register('description')}
        error={errors.description?.message}
      />
      <TextInput
        label="Price"
        type="number"
        aria-label="Price"
        {...register('price')}
        error={errors.price?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="mt-4 w-full">
        {isSubmitting ? 'Creating Product...' : 'Create Product'}
      </Button>
    </form>
  );
};

export default ProductForm;