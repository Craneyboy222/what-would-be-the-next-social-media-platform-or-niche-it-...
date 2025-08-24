import React from 'react';
import { useForm } from 'react-hook-form';
import { Checkbox, Button } from '../UI';

interface FilterFormProps {}

const FilterForm: React.FC<FilterFormProps> = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    try {
      // Implement filter functionality
      console.log('Filter Options:', data);
    } catch (error) {
      alert('Filtering failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto p-4 border border-gray-200 rounded-md">
      <Checkbox
        label="Option 1"
        aria-label="Option 1"
        {...register('option1')}
      />
      <Checkbox
        label="Option 2"
        aria-label="Option 2"
        {...register('option2')}
      />
      <Button type="submit" className="mt-2 w-full">
        Apply Filters
      </Button>
    </form>
  );
};

export default FilterForm;