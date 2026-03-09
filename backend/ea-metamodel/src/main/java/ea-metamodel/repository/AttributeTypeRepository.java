package ea.metamodel.repository;

import ea.metamodel.model.AttributeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AttributeTypeRepository extends JpaRepository<AttributeType, Long> {
    List<AttributeType> findByObjectTypeId(Long objectTypeId);
    List<AttributeType> findByRelationTypeId(Long relationTypeId);
    List<AttributeType> findByObjectTypeIdOrRelationTypeId(Long objectTypeId, Long relationTypeId);
}
