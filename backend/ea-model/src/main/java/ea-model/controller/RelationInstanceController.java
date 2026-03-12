package ea.model.controller;

import ea.model.model.RelationInstance;
import ea.model.service.RelationInstanceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/relations")
@CrossOrigin(origins = "*")
public class RelationInstanceController {

    private final RelationInstanceService service;

    public RelationInstanceController(RelationInstanceService service) {
        this.service = service;
    }

    @GetMapping
    public List<RelationInstance> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public RelationInstance findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/by-object/{objectId}")
    public List<RelationInstance> findByObjectId(@PathVariable Long objectId) {
        return service.findByObjectId(objectId);
    }

    @PostMapping
    public RelationInstance create(@RequestBody RelationInstance relation) {
        return service.create(relation);
    }

    @PutMapping("/{id}")
    public RelationInstance update(@PathVariable Long id, @RequestBody RelationInstance relation) {
        return service.update(id, relation);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
