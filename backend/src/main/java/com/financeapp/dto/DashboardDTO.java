package com.financeapp.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardDTO {
    private BigDecimal ingresoSemanal;
    private BigDecimal montoAhorroPersonalizado;

    private Integer porcNecesidades;
    private Integer porcDeseos;
    private Integer porcAhorro;

    private BigDecimal presupuestoNecesidades;
    private BigDecimal presupuestoDeseos;
    private BigDecimal presupuestoAhorro;

    private BigDecimal gastoNecesidades;
    private BigDecimal gastoDeseos;
    private BigDecimal gastoAhorro;

    private BigDecimal disponibleNecesidades;
    private BigDecimal disponibleDeseos;
    private BigDecimal disponibleAhorro;

    private LocalDate inicioSemana;
    private LocalDate finSemana;
}
