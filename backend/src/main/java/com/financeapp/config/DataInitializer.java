package com.financeapp.config;

import com.financeapp.model.ConfiguracionPresupuesto;
import com.financeapp.model.TarjetaIo;
import com.financeapp.model.Usuario;
import com.financeapp.repository.ConfiguracionPresupuestoRepository;
import com.financeapp.repository.TarjetaIoRepository;
import com.financeapp.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Optional;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ConfiguracionPresupuestoRepository configuracionPresupuestoRepository;

    @Autowired
    private TarjetaIoRepository tarjetaIoRepository;

    @Override
    public void run(String... args) throws Exception {
        // 1. Usuario Principal
        Optional<Usuario> existingUser = usuarioRepository.findByEmail("usuario@financeapp.com");
        if (existingUser.isEmpty()) {
            Usuario user = new Usuario();
            user.setNombre("Usuario Principal");
            user.setEmail("usuario@financeapp.com");
            user.setPasswordHash("123456");
            user.setIngresoSemanal(new BigDecimal("200.00"));
            user.setMontoAhorroSemanal(new BigDecimal("40.00"));
            user.setRol("USER");
            user.setActivo(true);
            user.setTelefono("999888777");
            user.setTarjetaPreferida("BCP");
            usuarioRepository.save(user);

            ConfiguracionPresupuesto config = new ConfiguracionPresupuesto();
            config.setUsuario(user);
            config.setPorcNecesidades(50);
            config.setPorcDeseos(30);
            config.setPorcAhorro(20);
            config.setMontoAhorroFijo(new BigDecimal("40.00"));
            configuracionPresupuestoRepository.save(config);

            TarjetaIo tarjeta = new TarjetaIo();
            tarjeta.setUsuario(user);
            tarjeta.setEntidad("BCP");
            tarjeta.setNombreTarjeta("Tarjeta iO BCP");
            tarjeta.setDiaCierre(20);
            tarjeta.setDiaPago(10);
            tarjeta.setLineaUtilizada(BigDecimal.ZERO);
            tarjeta.setLimiteCredito(new BigDecimal("1500.00"));
            tarjeta.setPorcentajeCashback(new BigDecimal("1.00"));
            tarjeta.setCashbackAcumulado(BigDecimal.ZERO);
            tarjetaIoRepository.save(tarjeta);
        } else {
            Usuario user = existingUser.get();
            if (user.getRol() == null) user.setRol("USER");
            if (user.getActivo() == null) user.setActivo(true);
            if (user.getTarjetaPreferida() == null) user.setTarjetaPreferida("BCP");
            if (user.getMontoAhorroSemanal() == null) user.setMontoAhorroSemanal(new BigDecimal("40.00"));
            if (user.getPasswordHash() != null && user.getPasswordHash().startsWith("$2a$10$wY1vzD")) {
                user.setPasswordHash("123456");
            }
            usuarioRepository.save(user);

            tarjetaIoRepository.findByUsuarioId(user.getId()).ifPresent(t -> {
                if (t.getEntidad() == null) t.setEntidad("BCP");
                if (t.getNombreTarjeta() == null) t.setNombreTarjeta("Tarjeta iO BCP");
                if (t.getLimiteCredito() == null) t.setLimiteCredito(new BigDecimal("1500.00"));
                if (t.getPorcentajeCashback() == null) t.setPorcentajeCashback(new BigDecimal("1.00"));
                tarjetaIoRepository.save(t);
            });
        }

        // 2. Administrador General
        if (usuarioRepository.findByEmail("admin@financeapp.com").isEmpty()) {
            Usuario admin = new Usuario();
            admin.setNombre("Administrador General");
            admin.setEmail("admin@financeapp.com");
            admin.setPasswordHash("admin123");
            admin.setIngresoSemanal(new BigDecimal("500.00"));
            admin.setMontoAhorroSemanal(new BigDecimal("150.00"));
            admin.setRol("ADMIN");
            admin.setActivo(true);
            admin.setTelefono("999000111");
            admin.setTarjetaPreferida("INTERBANK");
            usuarioRepository.save(admin);

            ConfiguracionPresupuesto config = new ConfiguracionPresupuesto();
            config.setUsuario(admin);
            config.setPorcNecesidades(50);
            config.setPorcDeseos(20);
            config.setPorcAhorro(30);
            config.setMontoAhorroFijo(new BigDecimal("150.00"));
            configuracionPresupuestoRepository.save(config);

            TarjetaIo tarjeta = new TarjetaIo();
            tarjeta.setUsuario(admin);
            tarjeta.setEntidad("INTERBANK");
            tarjeta.setNombreTarjeta("Interbank Benefit");
            tarjeta.setDiaCierre(25);
            tarjeta.setDiaPago(15);
            tarjeta.setLineaUtilizada(BigDecimal.ZERO);
            tarjeta.setLimiteCredito(new BigDecimal("3000.00"));
            tarjeta.setPorcentajeCashback(new BigDecimal("1.50"));
            tarjeta.setCashbackAcumulado(BigDecimal.ZERO);
            tarjetaIoRepository.save(tarjeta);
        }
    }
}
