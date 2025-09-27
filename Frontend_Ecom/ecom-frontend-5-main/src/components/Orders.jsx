import React, { useEffect, useState } from "react";
import axios from "../axios";
import { useAuth } from "../Context/AuthContext";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { username, role } = useAuth();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        console.log('Fetching orders for username:', username, 'role:', role);
        let res;
        if (role === 'ADMIN') {
          // Admin can see all orders
          res = await axios.get("/orders/all");
        } else {
          // Regular users see only their orders
          res = await axios.get("/orders", { params: { username: username || 'guest' } });
        }
        console.log('Orders response status:', res.status);
        console.log('Orders response data:', res.data);
        console.log('Orders array length:', res.data?.length);
        setOrders(res.data || []);
      } catch (e) {
        console.error("Failed to load orders", e);
        console.error("Error response:", e.response?.data);
        console.error("Error status:", e.response?.status);
        alert(`Failed to load orders: ${e.response?.data || e.message}`);
      }
    };
    if (username) {
      fetchOrders();
    }
  }, [username, role]);

  const deleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) {
      return;
    }
    
    try {
      console.log('=== FRONTEND DELETE ORDER REQUEST ===');
      console.log('Order ID:', orderId);
      console.log('Current user:', username);
      console.log('User role:', role);
      console.log('LocalStorage username:', localStorage.getItem('username'));
      console.log('LocalStorage password exists:', !!localStorage.getItem('password'));
      
      const deleteUrl = `/orders/${orderId}?username=${encodeURIComponent(username)}`;
      console.log('Delete URL:', deleteUrl);
      
      const response = await axios.delete(deleteUrl);
      console.log('Delete response status:', response.status);
      console.log('Delete response data:', response.data);
      
      // Remove the deleted order from the state
      setOrders(orders.filter(order => order.id !== orderId));
      alert('Order deleted successfully');
    } catch (error) {
      console.error('=== FRONTEND DELETE ERROR ===');
      console.error('Error object:', error);
      console.error('Error message:', error.message);
      console.error('Error response:', error.response);
      console.error('Error status:', error.response?.status);
      console.error('Error data:', error.response?.data);
      console.error('Error headers:', error.response?.headers);
      alert(`Failed to delete order: ${error.response?.data || error.message}`);
    }
  };

  const canDeleteOrder = (order) => {
    // Admin can delete any order, users can only delete their own orders
    return role === 'ADMIN' || order.username === username;
  };

  // Check if user is logged in
  if (!username) {
    return (
      <div className="container" style={{ marginTop: '6rem', textAlign: 'center' }}>
        <h3>Please login to view your orders</h3>
        <a href="/login" className="btn btn-primary">Login</a>
      </div>
    );
  }

  return (
    <div className="container" style={{ marginTop: '6rem', background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", minHeight: "100vh", padding: "20px" }}>
      {orders.length === 0 ? (
        <div className="text-center py-5">
          <i className="bi bi-cart-x" style={{ fontSize: '3rem', color: '#6c757d' }}></i>
          <h4 className="mt-3 text-muted">No orders yet</h4>
          <p className="text-muted">Start shopping to see your orders here!</p>
        </div>
      ) : (
        <div 
          className="grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
            padding: "20px 0",
          }}
        >
          {orders.map((order) => (
            <div
              key={order.id}
              className="card mb-3"
              style={{
                width: "100%",
                minHeight: "400px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                borderRadius: "10px",
                overflow: "hidden",
                backgroundColor: "#fff",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "stretch"
              }}
            >
              {/* Order Header */}
              <div
                style={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  padding: "15px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <h5 style={{ margin: "0 0 5px 0", fontSize: "1.2rem" }}>Order #{order.id}</h5>
                  <small style={{ opacity: "0.9" }}>Placed on {new Date(order.createdAt).toLocaleDateString()}</small>
                  {role === 'ADMIN' && (
                    <div style={{ marginTop: "5px" }}>
                      <small style={{ opacity: "0.8" }}>Customer: {order.username}</small>
                    </div>
                  )}
                </div>
                <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: "10px" }}>
                  <div>
                    <h4 style={{ margin: "0 0 5px 0", fontSize: "1.5rem" }}>${order.totalAmount}</h4>
                    <small style={{ opacity: "0.9" }}>Total Amount</small>
                  </div>
                  {canDeleteOrder(order) && (
                    <button
                      onClick={() => deleteOrder(order.id)}
                      style={{
                        backgroundColor: "#dc3545",
                        color: "white",
                        border: "none",
                        borderRadius: "5px",
                        padding: "8px 12px",
                        cursor: "pointer",
                        fontSize: "0.8rem"
                      }}
                      title="Delete Order"
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  )}
                </div>
              </div>

              {/* Order Items */}
              <div style={{ padding: "20px", flexGrow: 1 }}>
                <h6 style={{ marginBottom: "20px", color: "#495057", fontSize: "1.1rem", fontWeight: "600" }}>Items Ordered:</h6>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        padding: "15px",
                        border: "1px solid #e9ecef",
                        borderRadius: "8px",
                        backgroundColor: "#f8f9fa",
                        marginBottom: "10px"
                      }}
                    >
                      <div
                        style={{
                          width: "50px",
                          height: "50px",
                          backgroundColor: "#e9ecef",
                          borderRadius: "8px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginRight: "12px",
                          flexShrink: 0
                        }}
                      >
                        <i className="bi bi-box" style={{ fontSize: "1.2rem", color: "#6c757d" }}></i>
                      </div>
                      <div style={{ flexGrow: 1, minWidth: 0 }}>
                        <h6 style={{ margin: "0 0 4px 0", fontSize: "0.95rem", fontWeight: "600" }}>
                          {item.productName}
                        </h6>
                        <p style={{ margin: "0 0 6px 0", fontSize: "0.8rem", color: "#6c757d" }}>
                          {item.productBrand}
                        </p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: "0.8rem", color: "#6c757d" }}>
                            Qty: {item.quantity}
                          </span>
                          <span style={{ fontWeight: "600", color: "#007bff" }}>
                            ${item.unitPrice}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;


