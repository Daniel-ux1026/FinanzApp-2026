package com.financeapp.controller;

import com.financeapp.dto.GastoRequestDTO;
import com.financeapp.model.Gasto;
import com.financeapp.service.GastoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/gastos")
public class GastoController {

    @Autowired
    private GastoService gastoService;

    @PostMapping("/{usuarioId}")
    public ResponseEntity<Gasto> registrarGasto(@PathVariable Long usuarioId, @RequestBody GastoRequestDTO dto) {
        return ResponseEntity.ok(gastoService.registrarGasto(usuarioId, dto));
    }

    @GetMapping("/{usuarioId}/semana")
    public ResponseEntity<List<Gasto>> obtenerGastosSemana(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(gastoService.obtenerGastosSemana(usuarioId));
    }

    @GetMapping("/{usuarioId}")
    public ResponseEntity<List<Gasto>> obtenerTodosGastos(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(gastoService.obtenerTodosGastos(usuarioId));
    }

    @DeleteMapping("/item/{gastoId}")
    public ResponseEntity<Map<String, String>> eliminarGasto(@PathVariable Long gastoId) {
        gastoService.eliminarGasto(gastoId);
        return ResponseEntity.ok(Map.of("message", "Gasto eliminado correctamente"));
    }
}
