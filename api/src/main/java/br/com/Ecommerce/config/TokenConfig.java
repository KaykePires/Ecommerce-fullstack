package br.com.Ecommerce.config;

import br.com.Ecommerce.entity.User;
import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.auth0.jwt.interfaces.DecodedJWT;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Optional;

@Component // Componente de token
public class TokenConfig {

    @Value("${api.security.token.secret}")
    private String secret;

    public String generatedToken(User user){

        try {


        Algorithm algorithm = Algorithm.HMAC256(secret); // Usado para criptografar tudo que foi colocado no with...

        return JWT.create()
                .withClaim("userId", user.getId()) // Cria um campo inventado por você (chave + valor) onde você guarda o ID do usuário para o servidor saber qual ID está fazendo a requisição
                .withClaim("role", user.getRole().name()) // Guarda a Role do usuário
                .withSubject(user.getEmail()) // Campo padrão do JWT define quem é o dono principal desse crachá
                .withExpiresAt(Instant.now().plusSeconds(86000)) // Define a validade do crachá depois desse horário o token vence e o usuário precisa logar novamente
                .withIssuedAt(Instant.now()) // Diz o horário exato de quando o crachá foi criado
                .sign(algorithm); // Fecha o crachá colocando a assinatura do servidor
    } catch (JWTCreationException e) {
            throw new RuntimeException("Erro para gerar o token", e);
        }
    }

    public Optional<JWTUserData> validateToken(String token) {

        try {
            Algorithm algorithm = Algorithm.HMAC256((secret));

            DecodedJWT decode = JWT.require(algorithm)
                    .build().verify(token);
            return Optional.of(JWTUserData.builder().userId(decode.getClaim("userId").asLong())
                    .role(decode.getClaim("role").asString())
            // Faz a decodificação do userID e email
                    .email(decode.getSubject()).build());

        }catch (JWTVerificationException ex){
            return Optional.empty();
        }


    }
}
