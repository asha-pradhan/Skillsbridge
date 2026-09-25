package skillsbridge_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.SwapRequest;
import skillsbridge_backend.repository.SwapRequestRepository;

@Service
public class SwapRequestService {

    private final SwapRequestRepository swapRequestRepository;

    public SwapRequestService(SwapRequestRepository swapRequestRepository) {
        this.swapRequestRepository = swapRequestRepository;
    }

    public SwapRequest createRequest(SwapRequest request) {
        if (request.getStatus() == null) {
            request.setStatus("PENDING");
        }

        return swapRequestRepository.save(request);
    }

    public List<SwapRequest> getSentRequests(Long userId) {
        return swapRequestRepository.findBySender_UserId(userId);
    }

    public List<SwapRequest> getReceivedRequests(Long userId) {
        return swapRequestRepository.findByReceiver_UserId(userId);
    }

    public SwapRequest updateStatus(Long requestId, String status) {
        SwapRequest request = swapRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Swap request not found"));

        request.setStatus(status);

        return swapRequestRepository.save(request);
    }
}