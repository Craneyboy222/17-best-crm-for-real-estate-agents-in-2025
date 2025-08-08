import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchHomeData } from '../store/homeSlice';
import { AppDispatch, RootState } from '../store';
import { useEffect } from 'react';
import { Loader } from '../components/Loader';
import { HomeContent } from '../components/HomeContent';

const HomePage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { data, loading, error } = useSelector((state: RootState) => state.home);

    useEffect(() => {
        dispatch(fetchHomeData());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\