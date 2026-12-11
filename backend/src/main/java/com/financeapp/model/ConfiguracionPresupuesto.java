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
@Table(name = "configuracion_presupuesto")
public class ConfiguracionPresupuesto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    @Column(name = "porc_necesidades")
    private Integer porcNecesidades = 50;

    @Column(name = "porc_deseos")
    private Integer porcDeseos = 30;

    @Column(name = "porc_ahorro")
    private Integer porcAhorro = 20;

    @Column(name = "monto_ahorro_fijo", precision = 10, scale = 2)
    private BigDecimal montoAhorroFijo;
}
