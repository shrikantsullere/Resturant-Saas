const express = require('express');
const router = express.Router();
const controller = require('./superadmin.controller');

// --- DASHBOARD ---
router.get('/dashboard/stats', controller.getDashboardStats);
router.get('/dashboard/revenue-analytics', controller.getRevenueAnalytics);
// Add stubs for others requested
router.get('/dashboard/subscription-analytics', (req, res) => res.json({ success: true, data: [] }));
router.get('/dashboard/recent-activities', (req, res) => res.json({ success: true, data: [] }));
router.get('/dashboard/system-status', (req, res) => res.json({ success: true, data: { status: 'healthy' } }));
router.get('/dashboard/top-restaurants', (req, res) => res.json({ success: true, data: [] }));

// --- RESTAURANTS ---
router.get('/restaurants', controller.getRestaurants);
router.patch('/restaurants/:id/status', controller.updateRestaurantStatus);
router.get('/restaurants/:id', (req, res) => res.json({ success: true, data: {} }));
router.post('/restaurants/create', (req, res) => res.json({ success: true }));
router.put('/restaurants/:id', (req, res) => res.json({ success: true }));
router.delete('/restaurants/:id', (req, res) => res.json({ success: true }));
router.get('/restaurants/:id/analytics', (req, res) => res.json({ success: true, data: {} }));

// --- SUBSCRIPTIONS ---
router.get('/subscriptions', controller.getSubscriptions);
router.get('/subscription-plans', controller.getSubscriptionPlans);
router.post('/subscriptions/create', (req, res) => res.json({ success: true }));
router.put('/subscriptions/:id', (req, res) => res.json({ success: true }));
router.delete('/subscriptions/:id', (req, res) => res.json({ success: true }));
router.post('/subscription-plans/create', (req, res) => res.json({ success: true }));
router.patch('/subscriptions/:id/status', (req, res) => res.json({ success: true }));

// --- BILLING ---
router.get('/billing/transactions', controller.getBillingTransactions);
router.get('/billing/invoices', (req, res) => res.json({ success: true, data: [] }));
router.get('/billing/revenue', (req, res) => res.json({ success: true, data: [] }));
router.get('/billing/failed-payments', (req, res) => res.json({ success: true, data: [] }));
router.post('/billing/refund', (req, res) => res.json({ success: true }));

// --- USERS ---
router.get('/users', controller.getUsers);
router.patch('/users/:id/status', controller.updateUserStatus);
router.get('/users/:id', (req, res) => res.json({ success: true, data: {} }));
router.patch('/users/:id/role', (req, res) => res.json({ success: true }));
router.delete('/users/:id', (req, res) => res.json({ success: true }));
router.get('/users/activity-logs', (req, res) => res.json({ success: true, data: [] }));

// --- REPORTS ---
router.get('/reports/sales', controller.getReportsSales);
router.get('/reports/revenue', (req, res) => res.json({ success: true, data: [] }));
router.get('/reports/restaurants', (req, res) => res.json({ success: true, data: [] }));
router.get('/reports/subscriptions', (req, res) => res.json({ success: true, data: [] }));
router.get('/reports/users', (req, res) => res.json({ success: true, data: [] }));
router.get('/reports/export/pdf', (req, res) => res.json({ success: true }));
router.get('/reports/export/excel', (req, res) => res.json({ success: true }));

// --- SUPPORT ---
router.get('/support/tickets', controller.getSupportTickets);
router.get('/support/tickets/:id', (req, res) => res.json({ success: true, data: {} }));
router.patch('/support/tickets/:id/status', (req, res) => res.json({ success: true }));
router.post('/support/reply', (req, res) => res.json({ success: true }));

// --- SETTINGS ---
router.get('/settings', controller.getSettings);
router.put('/settings/update', (req, res) => res.json({ success: true }));
router.put('/settings/payment-gateway', (req, res) => res.json({ success: true }));
router.put('/settings/email', (req, res) => res.json({ success: true }));
router.put('/settings/branding', (req, res) => res.json({ success: true }));
router.put('/settings/security', (req, res) => res.json({ success: true }));

module.exports = router;
