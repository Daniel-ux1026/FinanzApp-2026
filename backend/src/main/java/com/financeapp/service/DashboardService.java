package com.financeapp.service;

import com.financeapp.dto.DashboardDTO;
import com.financeapp.dto.ResumenGastosDTO;
import com.financeapp.model.ConfiguracionPresupuesto;
import com.financeapp.model.Gasto.Categoria;
import com.financeapp.model.Usuario;
import com.financeapp.repository.ConfiguracionPresupuestoRepository;
import com.financeapp.repository.GastoRepository;
import com.financeapp.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@Service
public class DashboardService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ConfiguracionPresupuestoRepository configuracionPresupuestoRepository;

    @Autowired
    private GastoRepository gastoRepository;

    public DashboardDTO getDashboard(Long usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        ConfiguracionPresupuesto config = configuracionPresupuestoRepository.findByUsuarioId(usuarioId)
                .orElseGet(() -> {
                    ConfiguracionPresupuesto nc = new ConfiguracionPresupuesto();
                    nc.setUsuario(usuario);
                    nc.setPorcNecesidades(50);
                    nc.setPorcDeseos(30);
                    nc.setPorcAhorro(20);
                    return configuracionPresupuestoRepository.save(nc);
                });

        LocalDate today = LocalDate.now();
        LocalDate inicioSemana = today.with(DayOfWeek.MONDAY);
        LocalDate finSemana = today.with(DayOfWeek.SUNDAY);

        BigDecimal ingresoSemanal = usuario.getIngresoSemanal() != null
                ? usuario.getIngresoSemanal()
                : new BigDecimal("200.00");

        int pNec = config.getPorcNecesidades() != null ? config.getPorcNecesidades() : 50;
        int pDes = config.getPorcDeseos() != null ? config.getPorcDeseos() : 30;
        int pAho = config.getPorcAhorro() != null ? config.getPorcAhorro() : 20;

        BigDecimal presupuestoAhorro;
        BigDecimal presupuestoNecesidades;
        BigDecimal presupuestoDeseos;

        if (config.getMontoAhorroFijo() != null && config.getMontoAhorroFijo().compareTo(BigDecimal.ZERO) > 0) {
            presupuestoAhorro = config.getMontoAhorroFijo();
            BigDecimal restante = ingresoSemanal.subtract(presupuestoAhorro).max(BigDecimal.ZERO);
            int sumaNecDes = pNec + pDes;
            if (sumaNecDes > 0) {
                presupuestoNecesidades = restante.multiply(BigDecimal.valueOf(pNec))
                        .divide(BigDecimal.valueOf(sumaNecDes), 2, RoundingMode.HALF_UP);
                presupuestoDeseos = restante.subtract(presupuestoNecesidades).max(BigDecimal.ZERO);
            } else {
                presupuestoNecesidades = restante.multiply(new BigDecimal("0.625")).setScale(2, RoundingMode.HALF_UP);
                presupuestoDeseos = restante.subtract(presupuestoNecesidades);
            }
        } else {
            presupuestoNecesidades = ingresoSemanal.multiply(BigDecimal.valueOf(pNec)).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
            presupuestoDeseos = ingresoSemanal.multiply(BigDecimal.valueOf(pDes)).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
            presupuestoAhorro = ingresoSemanal.multiply(BigDecimal.valueOf(pAho)).divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);
        }

        List<ResumenGastosDTO> resumenGastos = gastoRepository.sumarGastosPorCategoriaYFecha(usuarioId, inicioSemana, finSemana);

        BigDecimal gastoNecesidades = BigDecimal.ZERO;
        BigDecimal gastoDeseos = BigDecimal.ZERO;
        BigDecimal gastoAhorro = BigDecimal.ZERO;

        for (ResumenGastosDTO dto : resumenGastos) {
            if (dto.getCategoria() == Categoria.Necesidades) gastoNecesidades = dto.getTotal();
            else if (dto.getCategoria() == Categoria.Deseos) gastoDeseos = dto.getTotal();
            else if (dto.getCategoria() == Categoria.Ahorro) gastoAhorro = dto.getTotal();
        }

        BigDecimal disponibleNecesidades = presupuestoNecesidades.subtract(gastoNecesidades);
        BigDecimal disponibleDeseos = presupuestoDeseos.subtract(gastoDeseos);
        BigDecimal disponibleAhorro = presupuestoAhorro.subtract(gastoAhorro);

        return DashboardDTO.builder()
                .ingresoSemanal(ingresoSemanal)
                .montoAhorroPersonalizado(presupuestoAhorro)
                .porcNecesidades(pNec)
                .porcDeseos(pDes)
                .porcAhorro(pAho)
                .presupuestoNecesidades(presupuestoNecesidades)
                .presupuestoDeseos(presupuestoDeseos)
                .presupuestoAhorro(presupuestoAhorro)
                .gastoNecesidades(gastoNecesidades)
                .gastoDeseos(gastoDeseos)
                .gastoAhorro(gastoAhorro)
                .disponibleNecesidades(disponibleNecesidades)
                .disponibleDeseos(disponibleDeseos)
                .disponibleAhorro(disponibleAhorro)
                .inicioSemana(inicioSemana)
                .finSemana(finSemana)
                .build();
    }
}
