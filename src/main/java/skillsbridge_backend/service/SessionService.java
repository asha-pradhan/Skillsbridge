package skillsbridge_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.Session;
import skillsbridge_backend.repository.SessionRepository;

@Service
public class SessionService {

    private final SessionRepository sessionRepository;

    public SessionService(SessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    public Session createSession(Session session) {
        return sessionRepository.save(session);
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