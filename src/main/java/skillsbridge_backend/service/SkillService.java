package skillsbridge_backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import skillsbridge_backend.entity.Skill;
import skillsbridge_backend.repository.SkillRepository;

@Service
public class SkillService {

    private final SkillRepository skillRepository;

    public SkillService(SkillRepository skillRepository) {
        this.skillRepository = skillRepository;
    }

    // Add a new skill
    public Skill addSkill(Skill skill) {
        return skillRepository.save(skill);
    }

    // Get all skills
    public List<Skill> getAllSkills() {
        return skillRepository.findAll();
    }

    // Get skills of a specific user
    public List<Skill> getSkillsByUser(Long userId) {
        return skillRepository.findByUser_UserId(userId);
    }

    // Delete a skill
    public void deleteSkill(Long skillId) {
        skillRepository.deleteById(skillId);
    }
}