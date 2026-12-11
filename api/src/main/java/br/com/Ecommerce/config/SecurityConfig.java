package br.com.Ecommerce.config;


import jakarta.servlet.DispatcherType;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration // Vai dizer para o spring que essa classe contém um bean de configuração
@EnableWebSecurity // Ativa a segurança web e permite que o desenvolvedor criar as próprias regras de acesso
public class SecurityConfig {

    private  final SecurityFilter securityFilter;
    public SecurityConfig(SecurityFilter securityFilter){
        this.securityFilter = securityFilter;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http){ // Aqui será aonde você criará os filtros de segurança
        return http
                .csrf(csrf -> csrf.disable()) // Desativa uma proteção que é comum em API Rest que não usam sessão de formulário
                .cors(cors -> cors.configure(http)) // Necessário quando o frontend será acessado a API por outro domínio e outra porta ex: React, Flutter etc
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // Essencial para APIs que usam JWT ou Tokens cada requisição vai trazer sua requisição sem depender da nossa sessão
                .authorizeHttpRequests(authorize -> authorize
                        .dispatcherTypeMatchers(DispatcherType.ERROR).permitAll()
                        .requestMatchers(HttpMethod.POST, ("/auth/login")).permitAll() // Tudo que for Post no auth/login vai está permitindo
                        .requestMatchers(HttpMethod.POST, ("/auth/register")).permitAll()
                        .requestMatchers(HttpMethod.POST, ("/dashboard/produtos")).hasRole("ADMIN") // Verificando se o usuário é admin para acessar dashboard
                        .anyRequest().authenticated()) // Qualquer rota que tiver em meu sistema precisa estár autenticado
                .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class) // Toda requisição passara por esse filtro
                .build();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }


    @Bean
    public PasswordEncoder passwordEncoder(){ // Tipo de password que será utilizado
        return new BCryptPasswordEncoder();
    }


}
