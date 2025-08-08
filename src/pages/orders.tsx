import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../store/ordersSlice';
import { AppDispatch, RootState } from '../store';
import { Loader } from '../components/Loader';
import { OrdersList } from '../components/OrdersList';

const OrdersPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { orders, loading, error } = useSelector((state: RootState) => state.orders);

    useEffect(() => {
        dispatch(fetchOrders());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\