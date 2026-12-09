package br.com.Ecommerce.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ProductRequest(@NotBlank(message = "Nome do produto é obrigatório") @Size(min = 5, max = 100) String name,
                             @NotNull(message = "Valor do produto obrigatório") @Positive BigDecimal value,
                             @NotNull(message = "Quantidade de produtos é obrigatório") Integer quantity,
                             @NotBlank(message = "Categoria do produto é obrigatório") @Size(min = 3, max = 70) String category) {
}

