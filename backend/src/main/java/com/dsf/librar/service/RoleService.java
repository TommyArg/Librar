package com.dsf.librar.service;

import com.dsf.librar.dto.response.RoleResponseDto;
import java.util.List;

public interface RoleService {
    List<RoleResponseDto> listRoles();
}