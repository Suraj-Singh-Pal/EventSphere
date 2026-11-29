
package com.eventsphere.checkin.entity;

import com.eventsphere.booking.entity.Booking;
import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(
        name = "digital_tickets",
        uniqueConstraints = {
                @UniqueConstraint(columnNames = "ticket_code"),
                @UniqueConstraint(columnNames = "booking_id")
        }
)
public class DigitalTicket {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 36)
    private String ticketCode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CheckInStatus checkInStatus;

    private LocalDateTime checkedInAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    private LocalDateTime createdAt;

    public DigitalTicket() {
    }

    public DigitalTicket(
            String ticketCode,
            CheckInStatus checkInStatus,
            Booking booking
    ) {
        this.ticketCode = ticketCode;
        this.checkInStatus = checkInStatus;
        this.booking = booking;
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public String getTicketCode() {
        return ticketCode;
    }

    public void setTicketCode(String ticketCode) {
        this.ticketCode = ticketCode;
    }

    public CheckInStatus getCheckInStatus() {
        return checkInStatus;
    }

    public void setCheckInStatus(CheckInStatus checkInStatus) {
        this.checkInStatus = checkInStatus;
    }

    public LocalDateTime getCheckedInAt() {
        return checkedInAt;
    }

    public void setCheckedInAt(LocalDateTime checkedInAt) {
        this.checkedInAt = checkedInAt;
    }

    public Booking getBooking() {
        return booking;
    }

    public void setBooking(Booking booking) {
        this.booking = booking;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
