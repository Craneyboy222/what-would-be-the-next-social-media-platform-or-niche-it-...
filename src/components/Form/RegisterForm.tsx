import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextInput, Button } from '../UI';
import { registerUser } from '../../api/auth';

const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

interface RegisterFormProps {}

const RegisterForm: React.FC<RegisterFormProps> = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = async (data: any) => {
    try {
      await registerUser(data);
      alert('Registration successful! Please log in.');
    } catch (error) {
      alert('Registration failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md mx-auto p-4 border border-gray-200 rounded-md">
      <TextInput
        label="Username"
        aria-label="Username"
        {...register('username')}
        error={errors.username?.message}
      />
      <TextInput
        label="Email"
        type="email"
        aria-label="Email"
        {...register('email')}
        error={errors.email?.message}
      />
      <TextInput
        label="Password"
        type="password"
        aria-label="Password"
        {...register('password')}
        error={errors.password?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="mt-4 w-full">
        {isSubmitting ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;