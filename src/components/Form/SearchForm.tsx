import React from 'react';
import { useForm } from 'react-hook-form';
import { TextInput, Button } from '../UI';

interface SearchFormProps {}

const SearchForm: React.FC<SearchFormProps> = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    try {
      // Implement search functionality
      console.log('Search Query:', data.query);
    } catch (error) {
      alert('Search failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto p-4 border border-gray-200 rounded-md">
      <TextInput
        label="Search"
        aria-label="Search"
        {...register('query')}
      />
      <Button type="submit" className="mt-2 w-full">
        Search
      </Button>
    </form>
  );
};

export default SearchForm;