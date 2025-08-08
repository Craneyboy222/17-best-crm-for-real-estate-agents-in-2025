import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetail } from '../../store/productSlice';
import { AppDispatch, RootState } from '../../store';
import { useRouter } from 'next/router';
import { Loader } from '../../components/Loader';
import { ProductDetail } from '../../components/ProductDetail';

const ProductDetailPage: React.FC = () => {
    const router = useRouter();
    const { id } = router.query;
    const dispatch = useDispatch<AppDispatch>();
    const { product, loading, error } = useSelector((state: RootState) => state.product);

    useEffect(() => {
        if (id) {
            dispatch(fetchProductDetail(id as string));
        }
    }, [dispatch, id]);

    if (loading) return <Loader />;
    if (error) return <div role=\