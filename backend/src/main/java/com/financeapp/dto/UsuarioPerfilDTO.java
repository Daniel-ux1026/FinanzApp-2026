package com.financeapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UsuarioPerfilDTO {
    private Long id;
    private String nombre;
    private String email;
    private String telefono;
    private String rol;
    private Boolean activo;
    private BigDecimal ingresoSemanal;
    private BigDecimal montoAhorroSemanal;
    private String tarjetaPreferida;
    private LocalDateTime creadoEn;

    // Presupuesto
    private Integer porcNecesidades;
    private Integer porcDeseos;
    private Integer porcAhorro;
    private BigDecimal montoAhorroFijo;

    // Tarjeta / Medio de Pago
    private String entidadTarjeta;
    private String nombreTarjeta;
    private Integer diaCierre;
    private Integer diaPago;
    private BigDecimal lineaUtilizada;
    private BigDecimal limiteCredito;
    private BigDecimal porcentajeCashback;
    private BigDecimal cashbackAcumulado;

    // Password change optional fields
    private String passwordActual;
    private String nuevaPassword;

    // Stats for admin
    private Integer totalGastosCount;
    private BigDecimal totalGastosMonto;
}
