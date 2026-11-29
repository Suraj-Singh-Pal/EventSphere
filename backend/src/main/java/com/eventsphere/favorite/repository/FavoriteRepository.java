
package com.eventsphere.favorite.repository;

import com.eventsphere.favorite.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    boolean existsByUser_IdAndEvent_Id(Long userId, Long eventId);

    Optional<Favorite> findByUser_IdAndEvent_Id(Long userId, Long eventId);

    List<Favorite> findByUser_IdOrderByCreatedAtDesc(Long userId);

    void deleteByUser_IdAndEvent_Id(Long userId, Long eventId);
}
