package com.financeapp.controller;

import com.financeapp.dto.AuthRequestDTO;
import com.financeapp.dto.UsuarioPerfilDTO;
import com.financeapp.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody AuthRequestDTO dto) {
        try {
            UsuarioPerfilDTO perfil = usuarioService.login(dto.getEmail(), dto.getPassword());
            return ResponseEntity.ok(perfil);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody AuthRequestDTO dto) {
        try {
            UsuarioPerfilDTO perfil = usuarioService.registrar(dto);
            return ResponseEntity.ok(perfil);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/usuarios/{id}")
    public ResponseEntity<UsuarioPerfilDTO> obtenerPerfil(@PathVariable Long id) {
        return ResponseEntity.ok(usuarioService.obtenerPerfil(id));
    }

    @PutMapping("/usuarios/{id}")
    public ResponseEntity<?> actualizarPerfil(@PathVariable Long id, @RequestBody UsuarioPerfilDTO dto) {
        try {
            return ResponseEntity.ok(usuarioService.actualizarPerfil(id, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Endpoints de Administrador
    @GetMapping("/admin/usuarios")
    public ResponseEntity<List<UsuarioPerfilDTO>> listarUsuarios() {
        return ResponseEntity.ok(usuarioService.listarTodosUsuarios());
    }

    @PostMapping("/admin/usuarios")
    public ResponseEntity<?> crearUsuarioAdmin(@RequestBody AuthRequestDTO dto) {
        try {
            return ResponseEntity.ok(usuarioService.registrar(dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/admin/usuarios/{id}")
    public ResponseEntity<?> editarUsuarioAdmin(@PathVariable Long id, @RequestBody UsuarioPerfilDTO dto) {
        try {
            return ResponseEntity.ok(usuarioService.actualizarPerfil(id, dto));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/admin/usuarios/{id}")
    public ResponseEntity<Map<String, String>> eliminarUsuarioAdmin(@PathVariable Long id) {
        usuarioService.eliminarUsuario(id);
        return ResponseEntity.ok(Map.of("message", "Usuario eliminado exitosamente"));
    }
}
