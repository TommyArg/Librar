package com.dsf.librar.service;

import com.dsf.librar.dto.DashboardKpiResponseDto;
import com.dsf.librar.entity.CashRegister;
import com.dsf.librar.enums.CashRegisterStatus;
import com.dsf.librar.repository.SaleRepository;
import com.dsf.librar.repository.StockSucursalRepository;
import com.dsf.librar.repository.CashRegisterRepository;
import com.dsf.librar.repository.CashMovementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Optional;

@Service
public class DashboardService {

    @Autowired
    private SaleRepository saleRepository;

    @Autowired
    private StockSucursalRepository stockSucursalRepository;

    @Autowired
    private CashRegisterRepository cashRegisterRepository;

    @Autowired
    private CashMovementRepository cashMovementRepository;

    public DashboardKpiResponseDto getDashboardKPIs() {
        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = LocalDate.now().atTime(LocalTime.MAX);

        // Total sales and today counting
        BigDecimal revenueToday = BigDecimal.ZERO; // saleRepository.getTotalRevenueBetween(startOfDay, endOfDay);
        Long salesCount = 0L; // saleRepository.countSalesBetween(startOfDay, endOfDay);

        // Low stock using StockSucursal logic
        long lowStock = stockSucursalRepository.findLowStock().size();

        // State and calculation of open cash register(to be determined)
        String cashStatus = "CERRADA";
        BigDecimal currentCashBalance = BigDecimal.ZERO;

        Optional<CashRegister> activeRegister = cashRegisterRepository.findAll()
                .stream()
                .filter(c -> c.getStatus() == CashRegisterStatus.OPEN)
                .findFirst();

        if (activeRegister.isPresent()) {
            CashRegister register = activeRegister.get();
            cashStatus = "ABIERTA";

            BigDecimal opening = register.getOpeningAmount() != null ? register.getOpeningAmount() : BigDecimal.ZERO;

            // Calculate movements in cash register
            CashMovementRepository.CashMovementTotals totals = cashMovementRepository.calculateTotals(register.getId());
            BigDecimal cashIn = (totals != null && totals.getCashIn() != null) ? totals.getCashIn() : BigDecimal.ZERO;
            BigDecimal cashOut = (totals != null && totals.getCashOut() != null) ? totals.getCashOut() : BigDecimal.ZERO;

            // Current balance is determined by: Balance actual = Apertura + Ingresos - Salidas
            currentCashBalance = opening.add(cashIn).subtract(cashOut);
        }

        return new DashboardKpiResponseDto(
                revenueToday != null ? revenueToday : BigDecimal.ZERO,
                salesCount != null ? salesCount : 0L,
                lowStock,
                cashStatus,
                currentCashBalance
        );
    }
}
