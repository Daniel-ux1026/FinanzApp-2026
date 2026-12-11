package com.financeapp.controller;

import com.financeapp.dto.DashboardDTO;
import com.financeapp.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/{usuarioId}")
    public ResponseEntity<DashboardDTO> getDashboard(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(dashboardService.getDashboard(usuarioId));
    }
}
