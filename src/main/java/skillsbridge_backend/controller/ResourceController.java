
package skillsbridge_backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import skillsbridge_backend.entity.Resource;
import skillsbridge_backend.service.ResourceService;

@RestController
@RequestMapping("/api/resources")
@CrossOrigin(origins = "http://localhost:8443")
public class ResourceController {

    private final ResourceService resourceService;

    public ResourceController(ResourceService resourceService) {
        this.resourceService = resourceService;
    }

    @PostMapping
    public Resource createResource(@RequestBody Resource resource) {
        return resourceService.createResource(resource);
    }

    @GetMapping
    public List<Resource> getApprovedResources() {
        return resourceService.getApprovedResources();
    }

    @GetMapping("/user/{userId}")
    public List<Resource> getResourcesByUser(@PathVariable Long userId) {
        return resourceService.getResourcesByUser(userId);
    }

    @PutMapping("/{resourceId}/status")
    public Resource updateResourceStatus(
            @PathVariable Long resourceId,
            @RequestParam String status) {

        return resourceService.updateResourceStatus(resourceId, status);
    }

    @DeleteMapping("/{resourceId}")
    public void deleteResource(@PathVariable Long resourceId) {
        resourceService.deleteResource(resourceId);
    }
}
