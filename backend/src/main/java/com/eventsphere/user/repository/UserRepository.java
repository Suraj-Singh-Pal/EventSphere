
package com.eventsphere.user.repository;

import com.eventsphere.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import com.eventsphere.user.entity.UserRole;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.Optional;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT COUNT(u) FROM User u")
Long countTotalUsers();

@Query("SELECT COUNT(u) FROM User u WHERE u.role = :role")
Long countUsersByRole(@Param("role") UserRole role);

List<User> findAllByOrderByIdAsc();

Optional<User> findById(Long id);
}
