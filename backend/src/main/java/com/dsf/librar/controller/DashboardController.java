package com.dsf.librar.controller;

import com.dsf.librar.dto.DashboardKpiResponseDto;
import com.dsf.librar.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    @GetMapping("/kpis")
    public ResponseEntity<DashboardKpiResponseDto> getKpis() {
        DashboardKpiResponseDto kpis = dashboardService.getDashboardKPIs();
        return ResponseEntity.ok(kpis);
    }
}