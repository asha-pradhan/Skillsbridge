package skillsbridge_backend.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import skillsbridge_backend.entity.Message;

public interface MessageRepository extends JpaRepository<Message, Long> {

    long countByReceiver_UserIdAndIsReadFalse(Long receiverId);
    
    long countByReceiver_UserIdAndSender_UserIdAndIsReadFalse(
    	    Long receiverId,
    	    Long senderId
    	);

    @Modifying
    @Query("UPDATE Message m SET m.isRead = true WHERE m.receiver.userId = :receiverId AND m.sender.userId = :senderId AND m.isRead = false")
    void markMessagesAsRead(
        @Param("receiverId") Long receiverId,
        @Param("senderId") Long senderId
    );
}