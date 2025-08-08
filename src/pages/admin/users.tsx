import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminUsers } from '../../store/adminUsersSlice';
import { AppDispatch, RootState } from '../../store';
import { Loader } from '../../components/Loader';
import { AdminUsersList } from '../../components/AdminUsersList';

const AdminUsersPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { users, loading, error } = useSelector((state: RootState) => state.adminUsers);

    useEffect(() => {
        dispatch(fetchAdminUsers());
    }, [dispatch]);

    if (loading) return <Loader />;
    if (error) return <div role=\