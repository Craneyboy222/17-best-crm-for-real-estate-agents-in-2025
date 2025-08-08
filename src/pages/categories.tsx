import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../store/categoriesSlice';
import { AppDispatch, RootState } from '../store';
import { Loader } from '../components/Loader';
import { CategoriesList } from '../components/CategoriesList';

const CategoriesPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { categories, loading, error } = useSelector((state: RootState) => state.categories);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\