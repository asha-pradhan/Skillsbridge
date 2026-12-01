
package skillsbridge_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import skillsbridge_backend.entity.Notification;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByRecipient_UserIdOrderByCreatedAtDesc(Long userId);
}
