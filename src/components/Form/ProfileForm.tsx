import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { TextInput, TextArea, Button } from '../UI';

const profileSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  bio: z.string().optional()
});

interface ProfileFormProps {}

const ProfileForm: React.FC<ProfileFormProps> = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(profileSchema)
  });

  const onSubmit = async (data: any) => {
    try {
      // API call to update profile
      console.log('Profile Updated:', data);
    } catch (error) {
      alert('Failed to update profile. Please try again.');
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
      <TextArea
        label="Bio"
        aria-label="Bio"
        {...register('bio')}
        error={errors.bio?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="mt-4 w-full">
        {isSubmitting ? 'Updating Profile...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;