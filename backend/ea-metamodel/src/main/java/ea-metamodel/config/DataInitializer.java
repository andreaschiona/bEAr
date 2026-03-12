package ea.metamodel.config;

import ea.metamodel.model.ObjectType;
import ea.metamodel.model.RelationType;
import ea.metamodel.repository.ObjectTypeRepository;
import ea.metamodel.repository.RelationTypeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.Optional;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(ObjectTypeRepository objectTypeRepository,
                                      RelationTypeRepository relationTypeRepository) {
        return args -> {
            initObjectTypes(objectTypeRepository);
            initRelationTypes(objectTypeRepository, relationTypeRepository);
        };
    }

    private void initObjectTypes(ObjectTypeRepository repository) {
        createObjectType(repository, "Application", "Applicazione enterprise");
        createObjectType(repository, "Technology", "Tecnologia/infrastruttura");
        createObjectType(repository, "Actor", "Attore/organizzazione");
    }

    private void createObjectType(ObjectTypeRepository repository, String name, String description) {
        Optional<ObjectType> existing = repository.findByName(name);
        if (existing.isEmpty()) {
            ObjectType type = new ObjectType();
            type.setName(name);
            type.setDescription(description);
            repository.save(type);
        }
    }

    private void initRelationTypes(ObjectTypeRepository objectTypeRepository,
                                    RelationTypeRepository relationTypeRepository) {
        Optional<ObjectType> application = objectTypeRepository.findByName("Application");
        Optional<ObjectType> actor = objectTypeRepository.findByName("Actor");
        Optional<ObjectType> technology = objectTypeRepository.findByName("Technology");

        if (application.isPresent() && actor.isPresent()) {
            createRelationType(relationTypeRepository, "IT Manager di un'applicazione",
                application.get(), actor.get());
        }

        if (application.isPresent() && technology.isPresent()) {
            createRelationType(relationTypeRepository, "Applicazione usa Tecnologia",
                application.get(), technology.get());
        }
    }

    private void createRelationType(RelationTypeRepository repository, String name,
                                     ObjectType source, ObjectType target) {
        Optional<RelationType> existing = repository.findByName(name);
        if (existing.isEmpty()) {
            RelationType type = new RelationType();
            type.setName(name);
            type.setSourceObjectType(source);
            type.setTargetObjectType(target);
            repository.save(type);
        }
    }
}
