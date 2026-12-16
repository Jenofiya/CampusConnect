package com.campusconnect.backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.campusconnect.backend.repository.StaffProfileRepository;
import com.campusconnect.backend.repository.UserRepository;
import com.campusconnect.backend.security.JwtAuthenticationFilter;
import com.campusconnect.backend.security.JwtService;

@Configuration
public class SecurityConfig {

    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final StaffProfileRepository staffProfileRepository;

    public SecurityConfig(
            JwtService jwtService,
            UserRepository userRepository,
            StaffProfileRepository staffProfileRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.staffProfileRepository = staffProfileRepository;
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of(
        "http://localhost:5173",
        "http://localhost:5174",
        "https://campusconnect-weld-kappa.vercel.app"
));

        configuration.setAllowedMethods(List.of(
                "GET", "POST", "PUT", "PATCH",
                "DELETE", "OPTIONS"
        ));

        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);
        configuration.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        JwtAuthenticationFilter jwtFilter =
                new JwtAuthenticationFilter(
                        jwtService,
                        userRepository,
                        staffProfileRepository
                );

        http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())

            .sessionManagement(session ->
                    session.sessionCreationPolicy(
                            SessionCreationPolicy.STATELESS
                    )
            )

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                        "/api/auth/register",
                        "/api/auth/login"
                ).permitAll()

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/staff/profile/me",
                        "/api/staff/assignments/me"
                ).hasRole("STAFF")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/api/staff/assignments/*/respond",
                        "/api/staff/assignments/*/complete"
                ).hasRole("STAFF")

                .requestMatchers(
                        "/api/staff/verify/**",
                        "/api/staff/verification/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/staff",
                        "/api/staff/profile/*",
                        "/api/staff/assignments/staff/*",
                        "/api/staff/assignments/event/*"
                ).hasRole("ADMIN")

                .requestMatchers(
                        HttpMethod.POST,
                        "/api/staff/assign"
                ).hasRole("ADMIN")

                .requestMatchers("/api/staff/**").denyAll()

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/events",
                        "/api/events/approved"
                ).permitAll()

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/events/my"
                ).hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers(
                        HttpMethod.POST,
                        "/api/events/**"
                ).hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers(
                        HttpMethod.PUT,
                        "/api/events/**"
                ).hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers(
                        HttpMethod.DELETE,
                        "/api/events/**"
                ).hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers("/api/registrations/**")
                .hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/venues/**"
                ).permitAll()

                .requestMatchers("/api/venues/**")
                .hasAnyRole("STUDENT", "STAFF")

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/lost-found/user/*",
                        "/api/lost-found/claimed/*"
                ).hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .requestMatchers(
                        HttpMethod.GET,
                        "/api/lost-found",
                        "/api/lost-found/search",
                        "/api/lost-found/status/*",
                        "/api/lost-found/category/*",
                        "/api/lost-found/*"
                ).permitAll()

                .requestMatchers("/api/lost-found/**")
                .hasAnyRole("STUDENT", "STAFF", "ADMIN")

                .anyRequest().authenticated()
            )

            .addFilterBefore(
                    jwtFilter,
                    UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}