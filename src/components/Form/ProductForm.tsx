import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import 'tailwindcss/tailwind.css';

interface ProductFormInputs {
  name: string;
  description: string;
  price: number;
  stock: number;
}

const schema = yup.object().shape({
  name: yup.string().required('Product name is required'),
  description: yup.string().required('Description is required'),
  price: yup.number().positive('Price must be positive').required('Price is required'),
  stock: yup.number().integer('Stock must be an integer').required('Stock is required')
});

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ProductFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: ProductFormInputs) => {
    try {
      // Simulate API call
      console.log('Creating product:', data);
    } catch (error) {
      console.error('Product creation failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\