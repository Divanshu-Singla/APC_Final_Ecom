package com.dishu.springecom.service;

import com.dishu.springecom.model.Order;
import com.dishu.springecom.model.OrderItem;
import com.dishu.springecom.model.Product;
import com.dishu.springecom.repo.OrderRepo;
import com.dishu.springecom.repo.ProductRepo;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {
    private final OrderRepo orderRepo;
    private final ProductRepo productRepo;

    public OrderService(OrderRepo orderRepo, ProductRepo productRepo) {
        this.orderRepo = orderRepo;
        this.productRepo = productRepo;
    }

    @Transactional
    public Order placeOrder(String username, List<OrderItem> incomingItems) {
        System.out.println("OrderService.placeOrder called with username: " + username);
        System.out.println("Incoming items: " + incomingItems);
        
        Order order = new Order();
        order.setUsername(username);

        BigDecimal total = BigDecimal.ZERO;
        for (OrderItem incoming : incomingItems) {
            System.out.println("Processing item: " + incoming);
            System.out.println("Looking for product with ID: " + incoming.getProductId());
            
            Product product = productRepo.findById(incoming.getProductId())
                .orElseThrow(() -> new IllegalArgumentException("Product not found: " + incoming.getProductId()));

            System.out.println("Found product: " + product.getName() + ", Stock: " + product.getStockQuantity());
            
            if (product.getStockQuantity() < incoming.getQuantity()) {
                throw new IllegalArgumentException("Insufficient stock for product: " + product.getName());
            }

            product.setStockQuantity(product.getStockQuantity() - incoming.getQuantity());
            productRepo.save(product);

            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setProductBrand(product.getBrand());
            item.setUnitPrice(product.getPrice());
            item.setQuantity(incoming.getQuantity());
            order.getItems().add(item);

            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(incoming.getQuantity())));
        }

        order.setTotalAmount(total);
        System.out.println("Saving order with total: " + total);
        return orderRepo.save(order);
    }

    public List<Order> getOrdersForUser(String username) {
        return orderRepo.findByUsernameOrderByCreatedAtDesc(username);
    }

    public List<Order> getAllOrders() {
        return orderRepo.findAll();
    }
    
    public Order getOrderById(Long id) {
        return orderRepo.findById(id).orElse(null);
    }

    @Transactional
    public void deleteOrder(Long id) {
        Order order = orderRepo.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Order not found with id: " + id));
        
        // Restore stock quantities for all items in the order
        for (OrderItem item : order.getItems()) {
            Product product = productRepo.findById(item.getProductId()).orElse(null);
            if (product != null) {
                product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
                productRepo.save(product);
            }
        }
        
        // Delete the order (cascade will handle order items)
        orderRepo.delete(order);
    }
}


