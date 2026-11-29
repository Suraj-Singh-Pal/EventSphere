package com.eventsphere.event.dto;

import java.util.List;

public record EventSearchResponse<T>(
        List<T> content,
        int page,
        int size,
        long totalElements,
        int totalPages,
        boolean first,
        boolean last
) {
}