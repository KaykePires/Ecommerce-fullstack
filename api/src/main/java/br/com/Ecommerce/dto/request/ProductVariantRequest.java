package br.com.Ecommerce.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record ProductVariantRequest(@NotBlank(message = "Acabamento é obrigatório") @Size(min = 5, max = 50) String finish,
                                    @NotNull(message = "Quantidade do produto obrigatório") @Positive Integer quantity,
                                    @NotBlank(message = "Imagem obrigatória") @Size(min = 5, max = 500) String imageUrl) {
}
