package com.financeapp.controller;

import com.financeapp.dto.TarjetaIoDTO;
import com.financeapp.service.TarjetaIoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tarjeta")
public class TarjetaIoController {

    @Autowired
    private TarjetaIoService tarjetaIoService;

    @GetMapping("/{usuarioId}")
    public ResponseEntity<TarjetaIoDTO> getEstadoTarjeta(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(tarjetaIoService.getEstadoTarjeta(usuarioId));
    }

    @PutMapping("/{usuarioId}")
    public ResponseEntity<TarjetaIoDTO> actualizarTarjeta(@PathVariable Long usuarioId, @RequestBody TarjetaIoDTO dto) {
        return ResponseEntity.ok(tarjetaIoService.actualizarTarjeta(usuarioId, dto));
    }

    @PostMapping("/{usuarioId}/pagar")
    public ResponseEntity<TarjetaIoDTO> pagarTarjeta(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(tarjetaIoService.pagarTarjeta(usuarioId));
    }
}
