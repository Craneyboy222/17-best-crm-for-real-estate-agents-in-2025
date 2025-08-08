import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrderDetail } from '../../store/orderSlice';
import { AppDispatch, RootState } from '../../store';
import { useRouter } from 'next/router';
import { Loader } from '../../components/Loader';
import { OrderDetail } from '../../components/OrderDetail';

const OrderDetailPage: React.FC = () => {
    const router = useRouter();
    const { id } = router.query;
    const dispatch = useDispatch<AppDispatch>();
    const { order, loading, error } = useSelector((state: RootState) => state.order);

    useEffect(() => {
        if (id) {
            dispatch(fetchOrderDetail(id as string));
        }
    }, [dispatch, id]);

    if (loading) return <Loader />;
    if (error) return <div role=\