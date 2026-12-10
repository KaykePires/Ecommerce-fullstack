package br.com.Ecommerce.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.Instant;

@Getter
@Setter
@Entity
@Table(name = "PRODUCT")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "NAME", nullable = false, length = 100)
    private String name;


    @Column(name = "VALUE", nullable = false)
    private BigDecimal value;


    @Column(name = "QUANTITY", nullable = false)
    private Integer quantity;

    @Column(name = "CATEGORY", nullable = false, length = 70)
    private String category;

    @Column(name = "PRODUCT_DATE", nullable = false, updatable = false)
    private Instant ProductDate;
}
