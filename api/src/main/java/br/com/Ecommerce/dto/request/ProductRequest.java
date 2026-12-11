package br.com.Ecommerce.dto.request;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record ProductRequest(@NotBlank(message = "Nome do produto é obrigatório") @Size(min = 5, max = 100) String name,
                             @NotBlank(message = "Descrição é obrigatória") @Size(min = 5, max = 120) String description,
                             @NotBlank(message = "Categoria é obrigatória") @Size(min = 5, max = 100) String category,
                             @NotNull(message = "Valor do produto obrigatório") @Positive BigDecimal value,
                             @Size(min= 2, max = 20) String badge)
                             {
}

