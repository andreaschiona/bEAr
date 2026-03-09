package ea.model.service;

import ea.model.model.RelationInstance;
import ea.model.repository.RelationInstanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class RelationInstanceService {

    private final RelationInstanceRepository repository;

    public RelationInstanceService(RelationInstanceRepository repository) {
        this.repository = repository;
    }

    public List<RelationInstance> findAll() {
        return repository.findAll();
    }

    public RelationInstance findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Relation not found: " + id));
    }

    public List<RelationInstance> findByObjectId(Long objectId) {
        return repository.findBySourceObjectIdOrTargetObjectId(objectId, objectId);
    }

    public List<RelationInstance> findByRelationTypeId(Long relationTypeId) {
        return repository.findByRelationTypeId(relationTypeId);
    }

    public RelationInstance create(RelationInstance relation) {
        return repository.save(relation);
    }

    public RelationInstance update(Long id, RelationInstance relation) {
        RelationInstance existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Relation not found: " + id));
        
        existing.setRelationTypeId(relation.getRelationTypeId());
        existing.setSourceObjectId(relation.getSourceObjectId());
        existing.setTargetObjectId(relation.getTargetObjectId());
        
        return repository.save(existing);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Relation not found: " + id);
        }
        repository.deleteById(id);
    }
}
