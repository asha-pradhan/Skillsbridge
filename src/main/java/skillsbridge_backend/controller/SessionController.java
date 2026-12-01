package skillsbridge_backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import skillsbridge_backend.entity.Session;
import skillsbridge_backend.service.SessionService;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "http://localhost:8443")
public class SessionController {

    private final SessionService sessionService;

    public SessionController(SessionService sessionService) {
        this.sessionService = sessionService;
    }

    @PostMapping
    public Session createSession(@RequestBody Session session) {
        return sessionService.createSession(session);
    }

    @GetMapping
    public List<Session> getAllSessions() {
        return sessionService.getAllSessions();
    }

    @GetMapping("/user/{userId}")
    public List<Session> getSessionsByUser(@PathVariable Long userId) {
        return sessionService.getSessionsByUser(userId);
    }

    @GetMapping("/partner/{userId}")
    public List<Session> getSessionsByPartner(@PathVariable Long userId) {
        return sessionService.getSessionsByPartner(userId);
    }

    @GetMapping("/completed/user/{userId}")
    public List<Session> getCompletedSessionsByUser(@PathVariable Long userId) {
        return sessionService.getCompletedSessionsByUser(userId);
    }
    
    @PutMapping("/{sessionId}/status")
    public Session updateSessionStatus(
            @PathVariable Long sessionId,
            @RequestParam String status) {

        return sessionService.updateSessionStatus(sessionId, status);
    }

    @DeleteMapping("/{sessionId}")
    public void deleteSession(@PathVariable Long sessionId) {
        sessionService.deleteSession(sessionId);
    }
}