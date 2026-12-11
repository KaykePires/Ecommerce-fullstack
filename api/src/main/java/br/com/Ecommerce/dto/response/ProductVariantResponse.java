package br.com.Ecommerce.dto.response;

public record ProductVariantResponse(
        Long id,
        String finish,
        Integer quantity,
        String imageURL
) {
}
