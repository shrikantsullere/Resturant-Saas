import api from '../../services/api';

export const getDashboardStats = () => api.get('/superadmin/dashboard/stats');
export const getRevenueAnalytics = () => api.get('/superadmin/dashboard/revenue-analytics');

export const getRestaurants = () => api.get('/superadmin/restaurants');
export const updateRestaurantStatus = (id, status) => api.patch(`/superadmin/restaurants/${id}/status`, { status });

export const getSubscriptions = () => api.get('/superadmin/subscriptions');
export const getSubscriptionPlans = () => api.get('/superadmin/subscription-plans');

export const getBillingTransactions = () => api.get('/superadmin/billing/transactions');

export const getUsers = () => api.get('/superadmin/users');
export const updateUserStatus = (id, status) => api.patch(`/superadmin/users/${id}/status`, { status });

export const getReports = () => api.get('/superadmin/reports/sales');
export const getSupportTickets = () => api.get('/superadmin/support/tickets');

export const getSettings = () => api.get('/superadmin/settings');
