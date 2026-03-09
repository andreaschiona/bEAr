package ea.model.service;

import ea.model.model.ObjectInstance;
import ea.model.repository.ObjectInstanceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class ObjectInstanceService {

    private final ObjectInstanceRepository repository;

    public ObjectInstanceService(ObjectInstanceRepository repository) {
        this.repository = repository;
    }

    public List<ObjectInstance> findAll() {
        return repository.findAll();
    }

    public ObjectInstance findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Object not found: " + id));
    }

    public List<ObjectInstance> findByObjectTypeId(Long objectTypeId) {
        return repository.findByObjectTypeId(objectTypeId);
    }

    public ObjectInstance create(ObjectInstance object) {
        return repository.save(object);
    }

    public ObjectInstance update(Long id, ObjectInstance object) {
        ObjectInstance existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Object not found: " + id));
        
        existing.setName(object.getName());
        existing.setDescription(object.getDescription());
        
        return repository.save(existing);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("Object not found: " + id);
        }
        repository.deleteById(id);
    }
}
