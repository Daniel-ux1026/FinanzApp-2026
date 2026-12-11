package com.financeapp.service;

import com.financeapp.dto.TarjetaIoDTO;
import com.financeapp.model.TarjetaIo;
import com.financeapp.model.Usuario;
import com.financeapp.repository.TarjetaIoRepository;
import com.financeapp.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Service
public class TarjetaIoService {

    @Autowired
    private TarjetaIoRepository tarjetaIoRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    public TarjetaIoDTO getEstadoTarjeta(Long usuarioId) {
        TarjetaIo tarjeta = tarjetaIoRepository.findByUsuarioId(usuarioId)
                .orElseGet(() -> {
                    Usuario u = usuarioRepository.findById(usuarioId)
                            .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
                    TarjetaIo nt = new TarjetaIo();
                    nt.setUsuario(u);
                    return tarjetaIoRepository.save(nt);
                });

        LocalDate hoy = LocalDate.now();
        int diaCierre = tarjeta.getDiaCierre() != null ? Math.min(Math.max(tarjeta.getDiaCierre(), 1), 28) : 20;
        int diaPago = tarjeta.getDiaPago() != null ? Math.min(Math.max(tarjeta.getDiaPago(), 1), 28) : 10;

        LocalDate proximoCierre = hoy.withDayOfMonth(diaCierre);
        if (hoy.isAfter(proximoCierre)) {
            proximoCierre = proximoCierre.plusMonths(1);
        }

        LocalDate proximoPago = hoy.withDayOfMonth(diaPago);
        if (hoy.isAfter(proximoPago)) {
            proximoPago = proximoPago.plusMonths(1);
        }

        int diasParaCierre = (int) ChronoUnit.DAYS.between(hoy, proximoCierre);
        int diasParaPago = (int) ChronoUnit.DAYS.between(hoy, proximoPago);

        return TarjetaIoDTO.builder()
                .entidad(tarjeta.getEntidad() != null ? tarjeta.getEntidad() : "BCP")
                .nombreTarjeta(tarjeta.getNombreTarjeta() != null ? tarjeta.getNombreTarjeta() : "Tarjeta iO BCP")
                .lineaUtilizada(tarjeta.getLineaUtilizada() != null ? tarjeta.getLineaUtilizada() : BigDecimal.ZERO)
                .limiteCredito(tarjeta.getLimiteCredito() != null ? tarjeta.getLimiteCredito() : new BigDecimal("1500.00"))
                .porcentajeCashback(tarjeta.getPorcentajeCashback() != null ? tarjeta.getPorcentajeCashback() : new BigDecimal("1.00"))
                .cashbackAcumulado(tarjeta.getCashbackAcumulado() != null ? tarjeta.getCashbackAcumulado() : BigDecimal.ZERO)
                .diasParaCierre(diasParaCierre)
                .diasParaPago(diasParaPago)
                .diaCorte(diaCierre)
                .diaPago(diaPago)
                .build();
    }

    @Transactional
    public TarjetaIoDTO actualizarTarjeta(Long usuarioId, TarjetaIoDTO dto) {
        TarjetaIo tarjeta = tarjetaIoRepository.findByUsuarioId(usuarioId)
                .orElseThrow(() -> new RuntimeException("Tarjeta no encontrada"));
        if (dto.getEntidad() != null) tarjeta.setEntidad(dto.getEntidad());
        if (dto.getNombreTarjeta() != null) tarjeta.setNombreTarjeta(dto.getNombreTarjeta());
        if (dto.getDiaCorte() != null) tarjeta.setDiaCierre(dto.getDiaCorte());
        if (dto.getDiaPago() != null) tarjeta.setDiaPago(dto.getDiaPago());
        if (dto.getLineaUtilizada() != null) tarjeta.setLineaUtilizada(dto.getLineaUtilizada());
        if (dto.getLimiteCredito() != null) tarjeta.setLimiteCredito(dto.getLimiteCredito());
        if (dto.getPorcentajeCashback() != null) tarjeta.setPorcentajeCashback(dto.getPorcentajeCashback());
        if (dto.getCashbackAcumulado() != null) tarjeta.setCashbackAcumulado(dto.getCashbackAcumulado());
        tarjetaIoRepository.save(tarjeta);

        usuarioRepository.findById(usuarioId).ifPresent(u -> {
            if (dto.getEntidad() != null) {
                u.setTarjetaPreferida(dto.getEntidad());
                usuarioRepository.save(u);
            }
        });

        return getEstadoTarjeta(usuarioId);
    }

    @Transactional
    public TarjetaIoDTO pagarTarjeta(Long usuarioId) {
        TarjetaIo tarjeta = tarjetaIoRepository.findByUsuarioId(usuarioId)
                .orElseThrow(() -> new RuntimeException("Tarjeta no encontrada"));
        tarjeta.setLineaUtilizada(BigDecimal.ZERO);
        tarjetaIoRepository.save(tarjeta);
        return getEstadoTarjeta(usuarioId);
    }
}
