package br.com.Ecommerce.dto.response;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;


public record ProductResponse(Long id,
                              String name,
                              String description,
                              String category,
                              BigDecimal value,
                              String badge,
                              Instant productDate,
                              List<ProductVariantResponse> variants
) {
}

