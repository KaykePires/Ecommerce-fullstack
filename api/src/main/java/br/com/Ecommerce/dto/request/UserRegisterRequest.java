package br.com.Ecommerce.dto.request;


import jakarta.validation.constraints.NotBlank;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;


public record UserRegisterRequest(@NotBlank(message = "Nome é obrigatório") String name,
                                  @NotBlank(message = "E-mail é obrigatório") String email,
                                  @NotBlank(message = "Senha é obrigatório") String password) {

}
