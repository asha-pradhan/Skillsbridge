
package skillsbridge_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import skillsbridge_backend.entity.Resource;

public interface ResourceRepository extends JpaRepository<Resource, Long> {

    List<Resource> findByUser_UserId(Long userId);

    List<Resource> findByStatus(String status);

}
