package br.com.Ecommerce.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UserLoginRequest(@NotBlank(message = "E-mail é obrigatório") @Email(message= "Email inválido") String email,
                               @NotBlank(message = "Senha é obrigatório") String password) {



}
