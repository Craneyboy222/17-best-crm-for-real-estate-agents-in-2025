import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/productsSlice';
import { AppDispatch, RootState } from '../store';
import { Loader } from '../components/Loader';
import { ProductsList } from '../components/ProductsList';

const ProductsPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { products, loading, error } = useSelector((state: RootState) => state.products);

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\