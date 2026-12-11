package com.financeapp.repository;

import com.financeapp.dto.ResumenGastosDTO;
import com.financeapp.model.Gasto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface GastoRepository extends JpaRepository<Gasto, Long> {
    List<Gasto> findByUsuarioId(Long usuarioId);
    
    List<Gasto> findByUsuarioIdAndFechaGastoBetween(Long usuarioId, LocalDate start, LocalDate end);

    @Query("SELECT new com.financeapp.dto.ResumenGastosDTO(g.categoria, SUM(g.monto)) " +
           "FROM Gasto g WHERE g.usuario.id = :usuarioId AND g.fechaGasto BETWEEN :start AND :end " +
           "GROUP BY g.categoria")
    List<ResumenGastosDTO> sumarGastosPorCategoriaYFecha(@Param("usuarioId") Long usuarioId, 
                                                         @Param("start") LocalDate start, 
                                                         @Param("end") LocalDate end);
}
