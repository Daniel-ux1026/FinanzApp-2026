package com.financeapp.repository;

import com.financeapp.model.TarjetaIo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TarjetaIoRepository extends JpaRepository<TarjetaIo, Long> {
    Optional<TarjetaIo> findByUsuarioId(Long usuarioId);
}
