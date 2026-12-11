package br.com.Ecommerce.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(name = "PRODUCT_VARIANT")
public class ProductVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne // Muitas variantes pertencem a um produto
    @JoinColumn(name = "PRODUCT_ID", nullable = false) // Avisa o Hibernate qual coluna da tabela guarda o ID
    private Product product; // Atributo com o "pai"

    @Column(name = "FINISH", length = 50, nullable = false)
    private String finish;

    @Column(name = "QUANTITY", nullable = false)
    private Integer quantity;

    @Column(name = "IMAGE_URL", length = 500, nullable = false)
    private String imageURL;

}
