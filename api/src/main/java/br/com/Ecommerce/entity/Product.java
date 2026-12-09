package br.com.Ecommerce.entity;

import jakarta.persistence.*;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.Instant;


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

    @Getter
    @Column(name = "PRODUCT_DATE", nullable = false, updatable = false)
    private Instant ProductDate;

    public long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getValue() {
        return value;
    }

    public void setValue(BigDecimal value) {
        this.value = value;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public void setProductDate(Instant productDate) {
        ProductDate = productDate;
    }
}
