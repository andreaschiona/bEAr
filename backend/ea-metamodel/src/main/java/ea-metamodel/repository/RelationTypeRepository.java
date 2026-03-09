package ea.metamodel.repository;

import ea.metamodel.model.RelationType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface RelationTypeRepository extends JpaRepository<RelationType, Long> {
    Optional<RelationType> findByName(String name);
    boolean existsByName(String name);
}
