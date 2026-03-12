package ea.metamodel.service;

import ea.metamodel.model.RelationType;
import ea.metamodel.repository.RelationTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class RelationTypeService {

    private final RelationTypeRepository repository;

    public RelationTypeService(RelationTypeRepository repository) {
        this.repository = repository;
    }

    public List<RelationType> findAll() {
        return repository.findAll();
    }

    public RelationType findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException("RelationType not found: " + id));
    }

    public RelationType create(RelationType relationType) {
        if (repository.findByName(relationType.getName()).isPresent()) {
            throw new RuntimeException("RelationType already exists: " + relationType.getName());
        }
        return repository.save(relationType);
    }

    public RelationType update(Long id, RelationType relationType) {
        RelationType existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("RelationType not found: " + id));
        
        existing.setName(relationType.getName());
        existing.setDescription(relationType.getDescription());
        existing.setSourceObjectType(relationType.getSourceObjectType());
        existing.setTargetObjectType(relationType.getTargetObjectType());
        
        return repository.save(existing);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("RelationType not found: " + id);
        }
        repository.deleteById(id);
    }
}
