import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { registerUser } from '../store/authSlice';
import { AppDispatch } from '../store';

interface RegisterFormInputs {
    name: string;
    email: string;
    password: string;
}

const RegisterPage: React.FC = () => {
    const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>();
    const dispatch = useDispatch<AppDispatch>();

    const onSubmit = (data: RegisterFormInputs) => {
        dispatch(registerUser(data));
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className=\