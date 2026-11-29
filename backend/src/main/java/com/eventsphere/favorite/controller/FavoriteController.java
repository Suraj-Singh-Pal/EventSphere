
package com.eventsphere.favorite.controller;

import com.eventsphere.common.response.ApiResponse;
import com.eventsphere.favorite.dto.FavoriteResponse;
import com.eventsphere.favorite.service.FavoriteService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/favorites")
public class FavoriteController {

    private final FavoriteService favoriteService;

    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @PostMapping("/{eventId}")
    public ApiResponse<FavoriteResponse> addFavorite(
            @PathVariable Long eventId,
            Authentication authentication
    ) {
        FavoriteResponse response =
                favoriteService.addFavorite(
                        authentication.getName(), eventId);

        return ApiResponse.success(
                "Event added to favorites successfully", response);
    }

    @GetMapping("/my")
    public ApiResponse<List<FavoriteResponse>> getMyFavorites(
            Authentication authentication
    ) {
        List<FavoriteResponse> response =
                favoriteService.getMyFavorites(
                        authentication.getName());

        return ApiResponse.success(
                "Favorites fetched successfully", response);
    }

    @DeleteMapping("/{eventId}")
    public ApiResponse<Void> removeFavorite(
            @PathVariable Long eventId,
            Authentication authentication
    ) {
        favoriteService.removeFavorite(
                authentication.getName(), eventId);

        return ApiResponse.success(
                "Event removed from favorites successfully", null);
    }
}
