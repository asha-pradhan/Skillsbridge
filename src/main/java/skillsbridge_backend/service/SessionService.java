package skillsbridge_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.Notification;
import skillsbridge_backend.service.NotificationService;

import skillsbridge_backend.entity.Session;
import skillsbridge_backend.repository.SessionRepository;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;
    
    private final NotificationService notificationService;


public SessionService(
        SessionRepository sessionRepository,
        NotificationService notificationService) {
    this.sessionRepository = sessionRepository;
    this.notificationService = notificationService;
}



public Session createSession(Session session) {
    Session savedSession = sessionRepository.save(session);

    Notification notification = new Notification();
    notification.setRecipient(session.getPartner());
    notification.setType("session");
    notification.setMessage(
        "A new session has been scheduled for " +
        session.getSkill() + " on " +
        session.getSessionDate() + " at " +
        session.getSessionTime()
    );

    notificationService.createNotification(notification);

    return savedSession;
}


    public List<Session> getAllSessions() {
        return sessionRepository.findAll();
    }

    public List<Session> getSessionsByUser(Long userId) {
        return sessionRepository.findByUser_UserId(userId);
    }

    public List<Session> getSessionsByPartner(Long userId) {
        return sessionRepository.findByPartner_UserId(userId);  
    }

    public List<Session> getCompletedSessionsByUser(Long userId) {
        return sessionRepository
                .findByUser_UserIdOrPartner_UserId(userId, userId)
                .stream()
                .filter(session -> "completed".equalsIgnoreCase(session.getStatus()))
                .toList();
    }
    public Session updateSessionStatus(Long sessionId, String status) {
        Session session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        session.setStatus(status);

        return sessionRepository.save(session);
    }

    public void deleteSession(Long sessionId) {
        sessionRepository.deleteById(sessionId);
    }
}