package skillsbridge_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import skillsbridge_backend.entity.Session;

public interface SessionRepository extends JpaRepository<Session, Long> {

    List<Session> findByUser_UserId(Long userId);

    List<Session> findByPartner_UserId(Long userId);
    
    List<Session> findByUser_UserIdOrPartner_UserId(Long userId, Long partnerId);
}