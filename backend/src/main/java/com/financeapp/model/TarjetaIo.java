package com.financeapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "tarjeta_io")
public class TarjetaIo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    @Column(name = "entidad", length = 30)
    private String entidad = "BCP";

    @Column(name = "nombre_tarjeta", length = 80)
    private String nombreTarjeta = "Tarjeta iO BCP";

    @Column(name = "dia_cierre")
    private Integer diaCierre = 20;

    @Column(name = "dia_pago")
    private Integer diaPago = 10;

    @Column(name = "linea_utilizada", precision = 10, scale = 2)
    private BigDecimal lineaUtilizada = BigDecimal.ZERO;

    @Column(name = "limite_credito", precision = 10, scale = 2)
    private BigDecimal limiteCredito = new BigDecimal("1500.00");

    @Column(name = "porcentaje_cashback", precision = 5, scale = 2)
    private BigDecimal porcentajeCashback = new BigDecimal("1.00");

    @Column(name = "cashback_acumulado", precision = 10, scale = 2)
    private BigDecimal cashbackAcumulado = BigDecimal.ZERO;
}
