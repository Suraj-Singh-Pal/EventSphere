
package com.eventsphere.favorite.service;

import com.eventsphere.event.entity.Event;
import com.eventsphere.event.repository.EventRepository;
import com.eventsphere.favorite.dto.FavoriteResponse;
import com.eventsphere.favorite.entity.Favorite;
import com.eventsphere.favorite.repository.FavoriteRepository;
import com.eventsphere.user.entity.User;
import com.eventsphere.user.repository.UserRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final EventRepository eventRepository;
    private final UserRepository userRepository;

    public FavoriteService(
            FavoriteRepository favoriteRepository,
            EventRepository eventRepository,
            UserRepository userRepository
    ) {
        this.favoriteRepository = favoriteRepository;
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public FavoriteResponse addFavorite(String email, Long eventId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        Event event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Event not found"));

        if (event.getStatus() !=
                com.eventsphere.event.entity.EventStatus.PUBLISHED) {
            throw new IllegalArgumentException(
                    "Only published events can be favorited");
        }

        if (favoriteRepository.existsByUser_IdAndEvent_Id(
                user.getId(), eventId)) {
            throw new IllegalArgumentException(
                    "Event is already in your favorites");
        }

        Favorite favorite = new Favorite(user, event);
        Favorite savedFavorite = favoriteRepository.save(favorite);

        return toResponse(savedFavorite);
    }

    @Transactional(readOnly = true)
    public List<FavoriteResponse> getMyFavorites(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        return favoriteRepository
                .findByUser_IdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void removeFavorite(String email, Long eventId) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        Favorite favorite = favoriteRepository
                .findByUser_IdAndEvent_Id(user.getId(), eventId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Favorite not found"));

        favoriteRepository.delete(favorite);
    }

    private FavoriteResponse toResponse(Favorite favorite) {

        Event event = favorite.getEvent();

        return new FavoriteResponse(
                favorite.getId(),
                event.getId(),
                event.getTitle(),
                event.getCity(),
                event.getCategory(),
                event.getStartDateTime(),
                favorite.getCreatedAt()
        );
    }
}
