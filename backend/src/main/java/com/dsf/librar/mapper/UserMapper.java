package com.dsf.librar.mapper;

import com.dsf.librar.dto.request.UserRequestDto;
import com.dsf.librar.dto.response.UserResponseDto;
import com.dsf.librar.entity.User;
import org.mapstruct.*;

import java.util.List;

@Mapper(componentModel = "spring")
public interface UserMapper {

    @Mapping(target = "role", ignore = true)
    @Mapping(target = "sucursal", ignore = true)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "active", ignore = true)
    User toEntity(UserRequestDto dto);

    @Mapping(target = "role", source = "role.id")
    @Mapping(target = "roleName", source = "role.name")
    @Mapping(target = "sucursal", source = "sucursal.id")
    @Mapping(target = "sucursalName", source = "sucursal.name")
    UserResponseDto toDto(User user);

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "sucursal", ignore = true)
    @Mapping(target = "active", ignore = true)
    void updateUser(UserRequestDto dto, @MappingTarget User user);

    List<UserResponseDto> listUser(List<User> users);
}