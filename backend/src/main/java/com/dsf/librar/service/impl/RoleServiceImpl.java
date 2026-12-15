package com.dsf.librar.service.impl;

import com.dsf.librar.dto.response.RoleResponseDto;
import com.dsf.librar.repository.RoleRepository;
import com.dsf.librar.service.RoleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoleServiceImpl implements RoleService {

    private final RoleRepository roleRepository;

    @Override
    public List<RoleResponseDto> listRoles() {
        return roleRepository.findAll().stream()
                .map(role -> new RoleResponseDto(role.getId(), role.getName()))
                .toList();
    }
}