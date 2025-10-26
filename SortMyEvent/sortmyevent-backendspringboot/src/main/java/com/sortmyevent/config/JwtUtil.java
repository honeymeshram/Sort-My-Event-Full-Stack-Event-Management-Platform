package com.sortmyevent.config;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.Date;
import java.util.Map;

@Component
public class JwtUtil {

  private final String secret;
  private final long expirationMillis;
  private Key cachedKey;

  public JwtUtil(
		    @Value("${app.jwt.secret}") String secret,
		    @Value("${app.jwt.expiration}") long expirationMillis) {  // match YAML property
		    this.secret = secret;
		    this.expirationMillis = expirationMillis;
		}


  private Key key() {
    if (cachedKey == null) {
      try {
        MessageDigest md = MessageDigest.getInstance("SHA-512");
        byte[] hashed = md.digest(secret.getBytes(StandardCharsets.UTF_8));
        cachedKey = Keys.hmacShaKeyFor(hashed); // use hashed bytes as the HMAC key
      } catch (Exception e) {
        throw new RuntimeException("Failed to initialize JWT key", e);
      }
    }
    return cachedKey;
  }

  public String generate(String subject, Map<String,Object> claims) {
    Instant now = Instant.now();
    return Jwts.builder()
        .setClaims(claims)
        .setSubject(subject)
        .setIssuedAt(Date.from(now))
        .setExpiration(Date.from(now.plusMillis(expirationMillis)))
        .signWith(key(), SignatureAlgorithm.HS512)
        .compact();
  }

  public String username(String token) {
    return Jwts.parserBuilder().setSigningKey(key()).build()
        .parseClaimsJws(token).getBody().getSubject();
  }
}
