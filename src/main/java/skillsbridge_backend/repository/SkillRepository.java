package skillsbridge_backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import skillsbridge_backend.entity.Skill;

public interface SkillRepository extends JpaRepository<Skill, Long> {

    List<Skill> findByUser_UserId(Long userId);
}