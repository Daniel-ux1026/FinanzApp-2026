package com.financeapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TarjetaIoDTO {
    private String entidad;
    private String nombreTarjeta;
    private BigDecimal lineaUtilizada;
    private BigDecimal limiteCredito;
    private BigDecimal porcentajeCashback;
    private BigDecimal cashbackAcumulado;
    private Integer diasParaCierre;
    private Integer diasParaPago;
    private Integer diaCorte;
    private Integer diaPago;
}
