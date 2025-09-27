package com.dishu.springecom.controller;

import com.dishu.springecom.model.Order;
import com.dishu.springecom.model.OrderItem;
import com.dishu.springecom.service.OrderService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestParam String username, @RequestBody List<OrderItem> items) {
        try {
            System.out.println("Received order request for username: " + username);
            System.out.println("Order items count: " + items.size());
            System.out.println("Order items: " + items);
            
            if (items == null || items.isEmpty()) {
                return new ResponseEntity<>("Order items cannot be empty", HttpStatus.BAD_REQUEST);
            }
            
            Order order = orderService.placeOrder(username, items);
            System.out.println("Order created with ID: " + order.getId());
            return new ResponseEntity<>(order, HttpStatus.CREATED);
        } catch (IllegalArgumentException ex) {
            System.out.println("Order creation failed: " + ex.getMessage());
            return new ResponseEntity<>(ex.getMessage(), HttpStatus.BAD_REQUEST);
        } catch (Exception ex) {
            System.out.println("Unexpected error during order creation: " + ex.getMessage());
            ex.printStackTrace();
            return new ResponseEntity<>("Internal server error: " + ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @GetMapping
    public ResponseEntity<List<Order>> myOrders(@RequestParam String username) {
        System.out.println("Fetching orders for username: " + username);
        List<Order> orders = orderService.getOrdersForUser(username);
        System.out.println("Found " + orders.size() + " orders for user: " + username);
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }

    @GetMapping("/all")
    public ResponseEntity<List<Order>> allOrders() {
        return new ResponseEntity<>(orderService.getAllOrders(), HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long id, @RequestParam(required = false) String username) {
        System.out.println("=== DELETE ORDER REQUEST RECEIVED ===");
        System.out.println("Order ID: " + id);
        System.out.println("Username: " + username);
        System.out.println("Request method: DELETE");
        System.out.println("=====================================");
        
        try {
            // Check if user can delete this order
            Order order = orderService.getOrderById(id);
            if (order == null) {
                System.out.println("Order not found with ID: " + id);
                return new ResponseEntity<>("Order not found", HttpStatus.NOT_FOUND);
            }
            
            System.out.println("Order found - Owner: " + order.getUsername() + ", Requesting user: " + username);
            
            orderService.deleteOrder(id);
            System.out.println("Order deleted successfully");
            return new ResponseEntity<>("Order deleted successfully", HttpStatus.OK);
        } catch (IllegalArgumentException ex) {
            System.out.println("IllegalArgumentException: " + ex.getMessage());
            return new ResponseEntity<>(ex.getMessage(), HttpStatus.NOT_FOUND);
        } catch (Exception ex) {
            System.out.println("Unexpected error deleting order: " + ex.getMessage());
            ex.printStackTrace();
            return new ResponseEntity<>("Error deleting order: " + ex.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}


