package ea.model.controller;

import ea.model.model.ObjectInstance;
import ea.model.service.ObjectInstanceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/objects")

public class ObjectInstanceController {

    private final ObjectInstanceService service;

    public ObjectInstanceController(ObjectInstanceService service) {
        this.service = service;
    }

    @GetMapping
    public List<ObjectInstance> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ObjectInstance findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @GetMapping("/by-type/{objectTypeId}")
    public List<ObjectInstance> findByObjectTypeId(@PathVariable Long objectTypeId) {
        return service.findByObjectTypeId(objectTypeId);
    }

    @PostMapping
    public ObjectInstance create(@RequestBody ObjectInstance object) {
        return service.create(object);
    }

    @PutMapping("/{id}")
    public ObjectInstance update(@PathVariable Long id, @RequestBody ObjectInstance object) {
        return service.update(id, object);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
