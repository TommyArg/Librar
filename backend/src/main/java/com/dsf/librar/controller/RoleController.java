package com.dsf.librar.controller;

import com.dsf.librar.dto.response.RoleResponseDto;
import com.dsf.librar.service.RoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/roles")
@RequiredArgsConstructor
public class RoleController {

    private final RoleService roleService;

    @GetMapping("/list")
    public List<RoleResponseDto> listRoles() {
        return roleService.listRoles();
    }
}