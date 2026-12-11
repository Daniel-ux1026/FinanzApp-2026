package com.financeapp.dto;

import com.financeapp.model.Gasto.Categoria;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GastoRequestDTO {
    private String descripcion;
    private BigDecimal monto;
    private Categoria categoria;
    private LocalDate fechaGasto;
    private Boolean esTarjetaCredito;
    private String metodoPago;
}
