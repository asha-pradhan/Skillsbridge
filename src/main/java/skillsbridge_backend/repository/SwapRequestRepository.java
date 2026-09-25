package skillsbridge_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import skillsbridge_backend.entity.SwapRequest;

public interface SwapRequestRepository extends JpaRepository<SwapRequest, Long> {

    List<SwapRequest> findBySender_UserId(Long userId);

    List<SwapRequest> findByReceiver_UserId(Long userId);
}