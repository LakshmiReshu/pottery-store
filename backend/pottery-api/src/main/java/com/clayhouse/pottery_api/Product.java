package com.clayhouse.pottery_api;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.math.BigDecimal;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(nullable = false)
    private String shape;

    @Column(nullable = false)
    private String tone;

    protected Product() {
    }

    public Product(String name, String description, BigDecimal price, String shape, String tone) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.shape = shape;
        this.tone = tone;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getShape() {
        return shape;
    }

    public String getTone() {
        return tone;
    }
}