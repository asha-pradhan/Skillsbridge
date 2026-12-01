package skillsbridge_backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import skillsbridge_backend.entity.Message;
import skillsbridge_backend.entity.User;
import skillsbridge_backend.service.MessageService;

@RestController
@RequestMapping("/api/messages")
@CrossOrigin(origins = "http://localhost:8443")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    @PostMapping
    public Message sendMessage(
            @RequestParam Long senderId,
            @RequestParam Long receiverId,
            @RequestParam String message) {

        User sender = new User();
        sender.setUserId(senderId);

        User receiver = new User();
        receiver.setUserId(receiverId);

        return messageService.sendMessage(sender, receiver, message);
    }

    @GetMapping("/conversation")
    public List<Message> getConversation(
            @RequestParam Long user1,
            @RequestParam Long user2) {

        User firstUser = new User();
        firstUser.setUserId(user1);

        User secondUser = new User();
        secondUser.setUserId(user2);

        return messageService.getConversation(firstUser, secondUser);
    }
    @GetMapping("/unread-count")
    public long getUnreadCount(@RequestParam Long receiverId) {
        return messageService.getUnreadCount(receiverId);
    }
    
    @GetMapping("/unread-count-from-sender")
    public long getUnreadCountFromSender(
            @RequestParam Long receiverId,
            @RequestParam Long senderId) {

        return messageService.getUnreadCountFromSender(receiverId, senderId);
    }

    @PutMapping("/read")
    public void markMessagesAsRead(
            @RequestParam Long receiverId,
            @RequestParam Long senderId) {

        messageService.markMessagesAsRead(receiverId, senderId);
    }
}