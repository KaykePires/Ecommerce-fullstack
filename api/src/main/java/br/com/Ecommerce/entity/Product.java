package br.com.Ecommerce.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Getter
@Setter
@Entity
@Table(name = "PRODUCT")
public class Product {
    @Id
    @Column(name = "PRODUCT_ID")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "NAME", nullable = false, length = 100)
    private String name;

    @Column(name = "DESCRIPTION", length = 120, nullable = false)
    private String description;

    @Column(name = "CATEGORY", nullable = false, length = 100)
    private String category;

    @Column(name = "VALUE", nullable = false)
    private BigDecimal value;

    @Column(name = "BADGE", nullable = true, length = 20)
    private String badge;

    @CreationTimestamp
    @Column(name = "DATE_CREATED", nullable = false, updatable = false)
    private Instant dateCreated;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL) // Chamando product do ProductVariant
    private List<ProductVariant> variants = new ArrayList<>();

}
