package ea.metamodel.service;

import ea.metamodel.model.AttributeType;
import ea.metamodel.model.ObjectType;
import ea.metamodel.repository.AttributeTypeRepository;
import ea.metamodel.repository.ObjectTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class AttributeTypeService {

    private final AttributeTypeRepository repository;
    private final ObjectTypeRepository objectTypeRepository;

    public AttributeTypeService(AttributeTypeRepository repository, ObjectTypeRepository objectTypeRepository) {
        this.repository = repository;
        this.objectTypeRepository = objectTypeRepository;
    }

    public List<AttributeType> findAll() {
        return repository.findAll();
    }

    public List<AttributeType> findByObjectTypeId(Long objectTypeId) {
        return repository.findByObjectTypeId(objectTypeId);
    }

    public AttributeType findById(Long id) {
        return repository.findById(id)
            .orElseThrow(() -> new RuntimeException("AttributeType not found: " + id));
    }

    public AttributeType create(AttributeType attributeType) {
        if (attributeType.getObjectType() != null && attributeType.getObjectType().getId() != null) {
            ObjectType ot = objectTypeRepository.findById(attributeType.getObjectType().getId())
                .orElseThrow(() -> new RuntimeException("ObjectType not found"));
            attributeType.setObjectType(ot);
        }
        return repository.save(attributeType);
    }

    public AttributeType update(Long id, AttributeType attributeType) {
        AttributeType existing = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("AttributeType not found: " + id));
        
        existing.setName(attributeType.getName());
        existing.setType(attributeType.getType());
        existing.setDomain(attributeType.getDomain());
        
        return repository.save(existing);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("AttributeType not found: " + id);
        }
        repository.deleteById(id);
    }

    public List<AttributeType> findUsageImpact(Long id) {
        AttributeType attr = findById(id);
        return repository.findByObjectTypeIdOrRelationTypeId(
            attr.getObjectType() != null ? attr.getObjectType().getId() : 0,
            attr.getRelationType() != null ? attr.getRelationType().getId() : 0
        );
    }
}
