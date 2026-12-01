package skillsbridge_backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.Message;
import skillsbridge_backend.entity.User;
import skillsbridge_backend.repository.MessageRepository;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MessageService {

    private final MessageRepository messageRepository;

    public MessageService(MessageRepository messageRepository) {
        this.messageRepository = messageRepository;
    }

    public Message sendMessage(User sender, User receiver, String messageText) {

        Message message = new Message();

        message.setSender(sender);
        message.setReceiver(receiver);
        message.setMessage(messageText);
        message.setSentAt(LocalDateTime.now());

        return messageRepository.save(message);
    }

    public List<Message> getConversation(User user1, User user2) {

        return messageRepository.findAll().stream()
                .filter(message ->
                    (message.getSender().getUserId().equals(user1.getUserId())
                    && message.getReceiver().getUserId().equals(user2.getUserId()))
                    ||
                    (message.getSender().getUserId().equals(user2.getUserId())
                    && message.getReceiver().getUserId().equals(user1.getUserId()))
                )
                .toList();
    }
    public long getUnreadCount(Long receiverId) {
        return messageRepository.countByReceiver_UserIdAndIsReadFalse(receiverId);
    }
    
    public long getUnreadCountFromSender(Long receiverId, Long senderId) {
        return messageRepository
                .countByReceiver_UserIdAndSender_UserIdAndIsReadFalse(
                        receiverId,
                        senderId
                );
    }

    @Transactional
    public void markMessagesAsRead(Long receiverId, Long senderId) {
        messageRepository.markMessagesAsRead(receiverId, senderId);
    }
}