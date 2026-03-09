package ea.model.repository;

import ea.model.model.RelationInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RelationInstanceRepository extends JpaRepository<RelationInstance, Long> {
    List<RelationInstance> findBySourceObjectId(Long sourceObjectId);
    List<RelationInstance> findByTargetObjectId(Long targetObjectId);
    List<RelationInstance> findBySourceObjectIdOrTargetObjectId(Long sourceObjectId, Long targetObjectId);
    List<RelationInstance> findByRelationTypeId(Long relationTypeId);
}
