package com.financeapp.service;

import com.financeapp.dto.GastoRequestDTO;
import com.financeapp.model.Gasto;
import com.financeapp.model.TarjetaIo;
import com.financeapp.model.Usuario;
import com.financeapp.repository.GastoRepository;
import com.financeapp.repository.TarjetaIoRepository;
import com.financeapp.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@Service
public class GastoService {

    @Autowired
    private GastoRepository gastoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private TarjetaIoRepository tarjetaIoRepository;

    @Transactional
    public Gasto registrarGasto(Long usuarioId, GastoRequestDTO dto) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        Gasto gasto = new Gasto();
        gasto.setUsuario(usuario);
        gasto.setDescripcion(dto.getDescripcion());
        gasto.setMonto(dto.getMonto());
        gasto.setCategoria(dto.getCategoria());
        gasto.setFechaGasto(dto.getFechaGasto() != null ? dto.getFechaGasto() : LocalDate.now());
        gasto.setEsTarjetaCredito(Boolean.TRUE.equals(dto.getEsTarjetaCredito()));
        gasto.setMetodoPago(dto.getMetodoPago() != null && !dto.getMetodoPago().isBlank()
                ? dto.getMetodoPago()
                : (Boolean.TRUE.equals(dto.getEsTarjetaCredito()) ? (usuario.getTarjetaPreferida() != null ? usuario.getTarjetaPreferida() : "BCP") : "EFECTIVO"));

        if (Boolean.TRUE.equals(dto.getEsTarjetaCredito())) {
            TarjetaIo tarjeta = tarjetaIoRepository.findByUsuarioId(usuarioId)
                    .orElseGet(() -> {
                        TarjetaIo nt = new TarjetaIo();
                        nt.setUsuario(usuario);
                        return tarjetaIoRepository.save(nt);
                    });

            tarjeta.setLineaUtilizada(tarjeta.getLineaUtilizada().add(dto.getMonto()));
            BigDecimal porcCashback = tarjeta.getPorcentajeCashback() != null
                    ? tarjeta.getPorcentajeCashback()
                    : new BigDecimal("1.00");
            BigDecimal cashback = dto.getMonto().multiply(porcCashback).divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
            tarjeta.setCashbackAcumulado(tarjeta.getCashbackAcumulado().add(cashback));

            tarjetaIoRepository.save(tarjeta);
        }

        return gastoRepository.save(gasto);
    }

    @Transactional
    public void eliminarGasto(Long gastoId) {
        Gasto gasto = gastoRepository.findById(gastoId)
                .orElseThrow(() -> new RuntimeException("Gasto no encontrado"));
        if (Boolean.TRUE.equals(gasto.getEsTarjetaCredito())) {
            tarjetaIoRepository.findByUsuarioId(gasto.getUsuario().getId()).ifPresent(tarjeta -> {
                tarjeta.setLineaUtilizada(tarjeta.getLineaUtilizada().subtract(gasto.getMonto()).max(BigDecimal.ZERO));
                BigDecimal porcCashback = tarjeta.getPorcentajeCashback() != null
                        ? tarjeta.getPorcentajeCashback()
                        : new BigDecimal("1.00");
                BigDecimal cashback = gasto.getMonto().multiply(porcCashback).divide(new BigDecimal("100"), 2, RoundingMode.HALF_UP);
                tarjeta.setCashbackAcumulado(tarjeta.getCashbackAcumulado().subtract(cashback).max(BigDecimal.ZERO));
                tarjetaIoRepository.save(tarjeta);
            });
        }
        gastoRepository.delete(gasto);
    }

    public List<Gasto> obtenerGastosSemana(Long usuarioId) {
        LocalDate today = LocalDate.now();
        LocalDate inicioSemana = today.with(DayOfWeek.MONDAY);
        LocalDate finSemana = today.with(DayOfWeek.SUNDAY);
        return gastoRepository.findByUsuarioIdAndFechaGastoBetween(usuarioId, inicioSemana, finSemana);
    }

    public List<Gasto> obtenerTodosGastos(Long usuarioId) {
        return gastoRepository.findByUsuarioId(usuarioId);
    }
}
