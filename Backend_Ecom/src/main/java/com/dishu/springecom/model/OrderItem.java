package com.dishu.springecom.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id")
    @JsonBackReference
    private Order order;

    private int productId;
    private String productName;
    private String productBrand;
    private BigDecimal unitPrice;
    private int quantity;
    
    // Constructor for incoming order items (without order reference)
    public OrderItem(int productId, int quantity) {
        this.productId = productId;
        this.quantity = quantity;
    }
}


