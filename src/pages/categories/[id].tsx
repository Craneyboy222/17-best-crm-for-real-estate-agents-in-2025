import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategoryDetail } from '../../store/categorySlice';
import { AppDispatch, RootState } from '../../store';
import { useRouter } from 'next/router';
import { Loader } from '../../components/Loader';
import { CategoryDetail } from '../../components/CategoryDetail';

const CategoryDetailPage: React.FC = () => {
    const router = useRouter();
    const { id } = router.query;
    const dispatch = useDispatch<AppDispatch>();
    const { category, loading, error } = useSelector((state: RootState) => state.category);

    useEffect(() => {
        if (id) {
            dispatch(fetchCategoryDetail(id as string));
        }
    }, [dispatch, id]);

    if (loading) return <Loader />;
    if (error) return <div role=\