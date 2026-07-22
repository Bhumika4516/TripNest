package tripnest_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import tripnest_backend.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Long> {
}