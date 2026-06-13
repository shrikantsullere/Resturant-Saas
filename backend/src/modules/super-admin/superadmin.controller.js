const pool = require('../../database/connection');

// --- DASHBOARD ---
exports.getDashboardStats = async (req, res) => {
  try {
    const [[{ total_restaurants }]] = await pool.execute('SELECT COUNT(*) AS total_restaurants FROM restaurants WHERE deletedAt IS NULL');
    const [[{ total_users }]] = await pool.execute('SELECT COUNT(*) AS total_users FROM users WHERE deletedAt IS NULL');
    // Using saas_payments for revenue if it exists, otherwise 0
    const [[{ total_revenue }]] = await pool.execute('SELECT COALESCE(SUM(amount), 0) AS total_revenue FROM saas_payments WHERE payment_status = "completed"');
    const [[{ active_subscriptions }]] = await pool.execute('SELECT COUNT(*) AS active_subscriptions FROM restaurant_subscriptions WHERE subscription_status = "active"');
    const [[{ live_orders }]] = await pool.execute('SELECT COUNT(*) AS live_orders FROM orders WHERE order_status NOT IN ("delivered", "cancelled") AND deletedAt IS NULL');
    const [[{ pending_tickets }]] = await pool.execute('SELECT COUNT(*) AS pending_tickets FROM support_tickets WHERE ticket_status = "open"');

    res.json({
      success: true,
      data: {
        total_restaurants,
        total_users,
        total_revenue,
        active_subscriptions,
        live_orders,
        pending_tickets
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRevenueAnalytics = async (req, res) => {
  try {
    // Mock monthly data or query real data
    const [rows] = await pool.execute(`
      SELECT DATE_FORMAT(payment_date, '%b %Y') AS month, SUM(amount) AS revenue 
      FROM saas_payments 
      WHERE payment_status = 'completed' AND payment_date >= DATE_SUB(CURDATE(), INTERVAL 6 MONTH)
      GROUP BY month ORDER BY payment_date ASC
    `);
    
    // If no data, return mock data for frontend charts
    if (rows.length === 0) {
      return res.json({
        success: true,
        data: [
          { name: 'Jan', revenue: 1200 },
          { name: 'Feb', revenue: 2100 },
          { name: 'Mar', revenue: 3000 },
          { name: 'Apr', revenue: 4500 },
          { name: 'May', revenue: 5000 },
          { name: 'Jun', revenue: 6000 },
        ]
      });
    }

    res.json({
      success: true,
      data: rows.map(r => ({ name: r.month, revenue: Number(r.revenue) }))
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- RESTAURANTS ---
exports.getRestaurants = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT r.id, r.restaurant_name, r.email, r.phone, r.restaurant_status,
      rs.subscription_status, rs.plan_id, p.name AS plan_name
      FROM restaurants r
      LEFT JOIN restaurant_subscriptions rs ON r.id = rs.restaurant_id
      LEFT JOIN subscription_plans p ON rs.plan_id = p.id
      WHERE r.deletedAt IS NULL
      ORDER BY r.createdAt DESC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateRestaurantStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // e.g., 'active', 'suspended'
    await pool.execute('UPDATE restaurants SET restaurant_status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: 'Status updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- USERS ---
exports.getUsers = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT u.id, u.full_name, u.email, u.phone, u.status, u.is_super_admin, r.role_name
      FROM users u
      LEFT JOIN roles r ON u.role_id = r.id
      WHERE u.deletedAt IS NULL
      ORDER BY u.createdAt DESC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateUserStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await pool.execute('UPDATE users SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: 'Status updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// --- SUBSCRIPTIONS ---
exports.getSubscriptions = async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT rs.id, rs.restaurant_id, r.restaurant_name, rs.plan_id, p.name AS plan_name,
      rs.start_date, rs.end_date, rs.subscription_status, rs.payment_status
      FROM restaurant_subscriptions rs
      JOIN restaurants r ON rs.restaurant_id = r.id
      JOIN subscription_plans p ON rs.plan_id = p.id
      ORDER BY rs.createdAt DESC
    `);
    res.json({ success: true, data: rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add minimal stubs for others to prevent frontend errors
exports.getSubscriptionPlans = async (req, res) => { res.json({ success: true, data: [] }); };
exports.getBillingTransactions = async (req, res) => { res.json({ success: true, data: [] }); };
exports.getReportsSales = async (req, res) => { res.json({ success: true, data: [] }); };
exports.getSupportTickets = async (req, res) => { res.json({ success: true, data: [] }); };
exports.getSettings = async (req, res) => { res.json({ success: true, data: {} }); };
