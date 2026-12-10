package br.com.Ecommerce.controller;

import br.com.Ecommerce.config.TokenConfig;
import br.com.Ecommerce.dto.request.UserLoginRequest;
import br.com.Ecommerce.dto.request.UserRegisterRequest;
import br.com.Ecommerce.dto.response.UserLoginResponse;
import br.com.Ecommerce.dto.response.UserRegisterResponse;
import br.com.Ecommerce.entity.User;
import br.com.Ecommerce.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import static br.com.Ecommerce.enums.Role.ROLE_USER;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder; // Password encoder que será utilizado
    // Por conta da configuração do Config o Spring encontrará automaticamente o Enconder para a criptografia da senha

    private final AuthenticationManager authenticationManager; // Faz o gerenciamento da autenticação

    private final TokenConfig tokenConfig;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, AuthenticationManager authenticationManager, TokenConfig tokenConfig){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenConfig = tokenConfig;
    }

    @PostMapping("/login")
    public ResponseEntity<UserLoginResponse> login(@Valid @RequestBody UserLoginRequest request){

        // Classe do Spring  a autenticação do usuário usando um email e uma senha
        UsernamePasswordAuthenticationToken userAndPass = new UsernamePasswordAuthenticationToken(request.email(), request.password());
        Authentication authentication = authenticationManager.authenticate(userAndPass); // Ele procura um Provider capaz de lidar com o token

        User user = (User) authentication.getPrincipal(); // Pegando o User
        String token = tokenConfig.generatedToken(user);
        return ResponseEntity.ok(new UserLoginResponse(token)); // Retornando o token do login do JWT
    }

    @PostMapping("/register")
    public ResponseEntity<UserRegisterResponse> register (@Valid @RequestBody UserRegisterRequest request){
        User newUser = new User();
        newUser.setPasswordHash(passwordEncoder.encode(request.password())); // Passando o enconder na senha do usuário
        newUser.setEmail(request.email());
        newUser.setName(request.name());
        newUser.setRole(ROLE_USER);

        userRepository.save(newUser);

        return ResponseEntity.status(HttpStatus.CREATED).body(new UserRegisterResponse(newUser.getName(), newUser.getEmail()));
    }
}
