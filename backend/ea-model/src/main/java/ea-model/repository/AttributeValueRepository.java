package ea.model.repository;

import ea.model.model.AttributeValue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AttributeValueRepository extends JpaRepository<AttributeValue, Long> {
    List<AttributeValue> findByObjectId(Long objectId);
    List<AttributeValue> findByAttributeTypeId(Long attributeTypeId);
}
