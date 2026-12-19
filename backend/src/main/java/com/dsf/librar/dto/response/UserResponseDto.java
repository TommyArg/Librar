package com.dsf.librar.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponseDto {
    private Long id;
    private String username;
    private String completeName;
    private Long role;
    private String roleName;      // nuevo
    private Long sucursal;
    private String sucursalName;  // nuevo
    private Boolean active;
}