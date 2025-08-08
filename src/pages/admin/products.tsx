import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminProducts } from '../../store/adminProductsSlice';
import { AppDispatch, RootState } from '../../store';
import { Loader } from '../../components/Loader';
import { AdminProductsList } from '../../components/AdminProductsList';

const AdminProductsPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { products, loading, error } = useSelector((state: RootState) => state.adminProducts);

    useEffect(() => {
        dispatch(fetchAdminProducts());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\