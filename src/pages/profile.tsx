import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserProfile, updateUserProfile } from '../store/userSlice';
import { AppDispatch, RootState } from '../store';
import { useForm } from 'react-hook-form';
import { Loader } from '../components/Loader';

interface ProfileFormInputs {
    name: string;
    email: string;
}

const ProfilePage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((state: RootState) => state.user);
    const { register, handleSubmit, setValue, formState: { errors } } = useForm<ProfileFormInputs>();

    useEffect(() => {
        dispatch(fetchUserProfile());
    }, [dispatch]);

    useEffect(() => {
        if (data) {
            setValue('name', data.name);
            setValue('email', data.email);
        }
    }, [data, setValue]);

    const onSubmit = (formData: ProfileFormInputs) => {
        dispatch(updateUserProfile(formData));
    };

    if (loading) return <Loader />;
    if (error) return <div role=\