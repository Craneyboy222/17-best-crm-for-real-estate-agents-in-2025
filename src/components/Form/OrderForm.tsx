import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import 'tailwindcss/tailwind.css';

interface OrderFormInputs {
  product: string;
  quantity: number;
  customerName: string;
  shippingAddress: string;
}

const schema = yup.object().shape({
  product: yup.string().required('Product is required'),
  quantity: yup.number().positive('Quantity must be positive').integer('Quantity must be an integer').required('Quantity is required'),
  customerName: yup.string().required('Customer name is required'),
  shippingAddress: yup.string().required('Shipping address is required')
});

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<OrderFormInputs>({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data: OrderFormInputs) => {
    try {
      // Simulate API call
      console.log('Placing order:', data);
    } catch (error) {
      console.error('Order placement failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className=\