package com.financeapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthRequestDTO {
    private String nombre;
    private String email;
    private String password;
    private String telefono;
    private BigDecimal ingresoSemanal;
    private BigDecimal montoAhorroSemanal;
    private String tarjetaPreferida;
}
