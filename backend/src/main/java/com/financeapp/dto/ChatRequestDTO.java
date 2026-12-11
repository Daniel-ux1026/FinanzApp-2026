package com.financeapp.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRequestDTO {
    private String message;
    private String nombreUsuario;
    private BigDecimal ingresoSemanal;
    private BigDecimal montoAhorroSemanal;
    private String tarjetaPreferida;
    private Integer diaCierre;
    private Integer diaPago;
}
