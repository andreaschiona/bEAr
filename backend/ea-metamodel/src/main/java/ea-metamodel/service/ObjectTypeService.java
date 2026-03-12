package ea.metamodel.service;

import ea.metamodel.dto.ObjectTypeRequest;
import ea.metamodel.dto.ObjectTypeResponse;
import ea.metamodel.model.AttributeType;
import ea.metamodel.model.ObjectType;
import ea.metamodel.repository.ObjectTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ObjectTypeService {

    private final ObjectTypeRepository repository;

    public ObjectTypeService(ObjectTypeRepository repository) {
        this.repository = repository;
    }

    public List<ObjectTypeResponse> findAll() {
        return repository.findAll().stream()
            .map(this::toResponse)
            .collect(Collectors.toList());
    }

    public ObjectTypeResponse findById(Long id) {
        ObjectType entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("ObjectType not found: " + id));
        return toResponse(entity);
    }

    public ObjectTypeResponse create(ObjectTypeRequest request) {
        if (repository.findByName(request.getName()).isPresent()) {
            throw new RuntimeException("ObjectType already exists: " + request.getName());
        }
        
        ObjectType entity = new ObjectType();
        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        
        entity = repository.save(entity);
        
        AttributeType idAttr = createDefaultAttribute(entity, "ID", "text");
        AttributeType nameAttr = createDefaultAttribute(entity, "Name", "text");
        AttributeType descAttr = createDefaultAttribute(entity, "Description", "text");
        
        entity.getAttributes().add(idAttr);
        entity.getAttributes().add(nameAttr);
        entity.getAttributes().add(descAttr);
        
        return toResponse(repository.save(entity));
    }

    private AttributeType createDefaultAttribute(ObjectType objectType, String name, String type) {
        AttributeType attr = new AttributeType();
        attr.setName(name);
        attr.setType(type);
        attr.setObjectType(objectType);
        return attr;
    }

    public ObjectTypeResponse update(Long id, ObjectTypeRequest request) {
        ObjectType entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("ObjectType not found: " + id));
        
        entity.setName(request.getName());
        entity.setDescription(request.getDescription());
        
        return toResponse(repository.save(entity));
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("ObjectType not found: " + id);
        }
        repository.deleteById(id);
    }

    private ObjectTypeResponse toResponse(ObjectType entity) {
        ObjectTypeResponse response = new ObjectTypeResponse();
        response.setId(entity.getId());
        response.setName(entity.getName());
        response.setDescription(entity.getDescription());
        return response;
    }
}
