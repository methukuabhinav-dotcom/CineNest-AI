import React from 'react';
import { useRouter } from 'next/router';
import AdminSidebar from '../../components/AdminSidebar';
import RevenueAnalytics from '../../components/RevenueAnalytics';

export default function AdminRevenue() {
    const router = useRouter();

    return (
        <div className="flex bg-background-dark min-h-screen text-white font-sans">
            <AdminSidebar />
            <main className="flex-1 p-8 ml-64">
                <h1 className="text-3xl font-bold mb-6 text-white border-b border-gray-700 pb-4">
                    Revenue Dashboard
                </h1>
                <RevenueAnalytics />
            </main>
        </div>
    );
}
