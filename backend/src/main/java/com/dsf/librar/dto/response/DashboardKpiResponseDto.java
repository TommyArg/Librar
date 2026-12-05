package com.dsf.librar.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class DashboardKpiResponseDto {
    private BigDecimal totalRevenueToday;
    private Long totalSalesCount;
    private Long lowStockProductsCount;
    private String cashRegisterStatus; // 'ABIERTA' o 'CERRADA'
    private BigDecimal currentCashBalance;
}