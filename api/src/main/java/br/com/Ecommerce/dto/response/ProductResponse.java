package br.com.Ecommerce.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

public record ProductResponse(Long id,
                              String name,
                              BigDecimal value,
                              Integer quantity,
                              String category,
                              LocalDate productDate
                              ) {


}

