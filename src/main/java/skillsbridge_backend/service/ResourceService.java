
package skillsbridge_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.Resource;
import skillsbridge_backend.repository.ResourceRepository;

@Service
public class ResourceService {

    private final ResourceRepository resourceRepository;

    public ResourceService(ResourceRepository resourceRepository) {
        this.resourceRepository = resourceRepository;
    }

    public Resource createResource(Resource resource) {
        resource.setStatus("APPROVED");
        return resourceRepository.save(resource);
    }

    public List<Resource> getApprovedResources() {
        return resourceRepository.findByStatus("APPROVED");
    }

    public List<Resource> getResourcesByUser(Long userId) {
        return resourceRepository.findByUser_UserId(userId);
    }

    public Resource updateResourceStatus(Long resourceId, String status) {
        Resource resource = resourceRepository.findById(resourceId)
                .orElseThrow(() -> new RuntimeException("Resource not found"));

        resource.setStatus(status);
        return resourceRepository.save(resource);
    }

    public void deleteResource(Long resourceId) {
        resourceRepository.deleteById(resourceId);
    }
}
