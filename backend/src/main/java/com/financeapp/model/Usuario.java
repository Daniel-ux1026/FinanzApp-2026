package com.financeapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "usuarios")
public class Usuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(nullable = false, unique = true, length = 150)
    private String email;

    @JsonIgnore
    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "ingreso_semanal", precision = 10, scale = 2)
    private BigDecimal ingresoSemanal = new BigDecimal("200.00");

    @Column(name = "monto_ahorro_semanal", precision = 10, scale = 2)
    private BigDecimal montoAhorroSemanal = new BigDecimal("40.00");

    @Column(name = "rol", length = 20)
    private String rol = "USER";

    @Column(name = "activo")
    private Boolean activo = true;

    @Column(name = "telefono", length = 30)
    private String telefono = "";

    @Column(name = "tarjeta_preferida", length = 30)
    private String tarjetaPreferida = "BCP";

    @CreationTimestamp
    @Column(name = "creado_en", updatable = false)
    private LocalDateTime creadoEn;

    @JsonIgnore
    @OneToOne(mappedBy = "usuario", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private ConfiguracionPresupuesto configuracionPresupuesto;

    @JsonIgnore
    @OneToOne(mappedBy = "usuario", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private TarjetaIo tarjetaIo;

    @JsonIgnore
    @OneToMany(mappedBy = "usuario", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Gasto> gastos;
}
