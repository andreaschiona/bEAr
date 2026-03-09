package ea.model.repository;

import ea.model.model.ObjectInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ObjectInstanceRepository extends JpaRepository<ObjectInstance, Long> {
    List<ObjectInstance> findByObjectTypeId(Long objectTypeId);
}
