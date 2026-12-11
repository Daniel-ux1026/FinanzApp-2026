package com.financeapp.dto;

import com.financeapp.model.Gasto.Categoria;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResumenGastosDTO {
    private Categoria categoria;
    private BigDecimal total;
}
