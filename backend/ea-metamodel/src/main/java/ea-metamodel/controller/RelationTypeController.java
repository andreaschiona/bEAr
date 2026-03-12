package ea.metamodel.controller;

import ea.metamodel.model.RelationType;
import ea.metamodel.service.RelationTypeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/relation-types")
@CrossOrigin(origins = "*")
public class RelationTypeController {

    private final RelationTypeService service;

    public RelationTypeController(RelationTypeService service) {
        this.service = service;
    }

    @GetMapping
    public List<RelationType> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public RelationType findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public RelationType create(@RequestBody RelationType relationType) {
        return service.create(relationType);
    }

    @PutMapping("/{id}")
    public RelationType update(@PathVariable Long id, @RequestBody RelationType relationType) {
        return service.update(id, relationType);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
