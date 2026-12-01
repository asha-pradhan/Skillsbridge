package skillsbridge_backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import skillsbridge_backend.entity.SwapRequest;
import skillsbridge_backend.service.SwapRequestService;

@RestController
@RequestMapping("/api/swap-requests")
@CrossOrigin(origins = "http://localhost:8443")
public class SwapRequestController {

    private final SwapRequestService swapRequestService;

    public SwapRequestController(SwapRequestService swapRequestService) {
        this.swapRequestService = swapRequestService;
    }

    @PostMapping
    public SwapRequest createRequest(@RequestBody SwapRequest request) {
        return swapRequestService.createRequest(request);
    }

    @GetMapping("/sent/{userId}")
    public List<SwapRequest> getSentRequests(@PathVariable Long userId) {
        return swapRequestService.getSentRequests(userId);
    }

    @GetMapping("/received/{userId}")
    public List<SwapRequest> getReceivedRequests(@PathVariable Long userId) {
        return swapRequestService.getReceivedRequests(userId);
    }

    @PutMapping("/{requestId}/status")
    public SwapRequest updateStatus(
            @PathVariable Long requestId,
            @RequestParam String status) {

        return swapRequestService.updateStatus(requestId, status);
    }
    @GetMapping("/user/{userId}")
    public List<SwapRequest> getRequestsByUser(@PathVariable Long userId) {
        List<SwapRequest> sent = swapRequestService.getSentRequests(userId);
        List<SwapRequest> received = swapRequestService.getReceivedRequests(userId);

        sent.addAll(received);

        return sent;
    }
}