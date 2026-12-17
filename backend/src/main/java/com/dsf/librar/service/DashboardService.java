package com.dsf.librar.service;

import com.dsf.librar.dto.DashboardKpiResponseDto;
import com.dsf.librar.entity.CashRegister;
import com.dsf.librar.entity.Sucursal;
import com.dsf.librar.entity.User;
import com.dsf.librar.enums.CashRegisterStatus;
import com.dsf.librar.repository.CashMovementRepository;
import com.dsf.librar.repository.CashRegisterRepository;
import com.dsf.librar.repository.SaleRepository;
import com.dsf.librar.repository.StockSucursalRepository;
import com.dsf.librar.repository.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Optional;

@Service
public class DashboardService {

    // Zona horaria del negocio (ajustar si corresponde)
    private static final ZoneId BUSINESS_ZONE = ZoneId.of("America/Argentina/Buenos_Aires");

    @Autowired
    private SaleRepository saleRepository;

    @Autowired
    private StockSucursalRepository stockSucursalRepository;

    @Autowired
    private CashRegisterRepository cashRegisterRepository;

    @Autowired
    private CashMovementRepository cashMovementRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public DashboardKpiResponseDto getDashboardKPIs() {
        LocalDate today = LocalDate.now(BUSINESS_ZONE);
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime startOfNextDay = today.plusDays(1).atStartOfDay();

        // Log temporal para diagnóstico (podés quitarlo después)
        System.out.println("[Dashboard] Rango ventas: " + startOfDay + " -> " + startOfNextDay
                + " (zona " + BUSINESS_ZONE + ")");

        Long sucursalId = getCurrentUserSucursalId();

        BigDecimal revenueToday;
        Long salesCount;
        //quickfix variable
        long lowStock = 0;
        String cashStatus = "CERRADA";
        BigDecimal currentCashBalance = BigDecimal.ZERO;

        if (sucursalId != null) {
            // ---------- Vista por sucursal ----------
            revenueToday = saleRepository.getTotalRevenueBetweenAndSucursal(startOfDay, startOfNextDay, sucursalId);
            salesCount = saleRepository.countSalesBetweenAndSucursal(startOfDay, startOfNextDay, sucursalId);
           // lowStock = stockSucursalRepository.findLowStockBySucursal(sucursalId).size();

            Optional<CashRegister> activeRegister = cashRegisterRepository
                    .findBySucursalIdAndStatus(sucursalId, CashRegisterStatus.OPEN);

            if (activeRegister.isPresent()) {
                cashStatus = "ABIERTA";
                currentCashBalance = calculateRegisterBalance(activeRegister.get());
            }
        } else {
            // ---------- Vista global (usuario sin sucursal, ej. admin) ----------
            revenueToday = saleRepository.getTotalRevenueBetween(startOfDay, startOfNextDay);
            salesCount = saleRepository.countSalesBetween(startOfDay, startOfNextDay);
            lowStock = stockSucursalRepository.findLowStock().size();

            List<CashRegister> openRegisters = cashRegisterRepository.findAll()
                    .stream()
                    .filter(c -> c.getStatus() == CashRegisterStatus.OPEN)
                    .toList();

            if (!openRegisters.isEmpty()) {
                cashStatus = "ABIERTA";
                for (CashRegister register : openRegisters) {
                    currentCashBalance = currentCashBalance.add(calculateRegisterBalance(register));
                }
            }
        }

        return new DashboardKpiResponseDto(
                revenueToday != null ? revenueToday : BigDecimal.ZERO,
                salesCount != null ? salesCount : 0L,
                lowStock,
                cashStatus,
                currentCashBalance
        );
    }

    private Long getCurrentUserSucursalId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth.getName() == null) {
            return null;
        }
        return userRepository.findByUsername(auth.getName())
                .map(User::getSucursal)
                .map(Sucursal::getId)
                .orElse(null);
    }

    private BigDecimal calculateRegisterBalance(CashRegister register) {
        BigDecimal opening = register.getOpeningAmount() != null ? register.getOpeningAmount() : BigDecimal.ZERO;
        CashMovementRepository.CashMovementTotals totals = cashMovementRepository.calculateTotals(register.getId());
        BigDecimal cashIn = (totals != null && totals.getCashIn() != null) ? totals.getCashIn() : BigDecimal.ZERO;
        BigDecimal cashOut = (totals != null && totals.getCashOut() != null) ? totals.getCashOut() : BigDecimal.ZERO;
        return opening.add(cashIn).subtract(cashOut);
    }
}
