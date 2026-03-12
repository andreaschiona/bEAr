package ea.metamodel.controller;

import ea.metamodel.dto.ObjectTypeRequest;
import ea.metamodel.dto.ObjectTypeResponse;
import ea.metamodel.service.ObjectTypeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/object-types")
@CrossOrigin(origins = "*")
public class ObjectTypeController {

    private final ObjectTypeService service;

    public ObjectTypeController(ObjectTypeService service) {
        this.service = service;
    }

    @GetMapping
    public List<ObjectTypeResponse> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ObjectTypeResponse findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public ObjectTypeResponse create(@RequestBody ObjectTypeRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public ObjectTypeResponse update(@PathVariable Long id, @RequestBody ObjectTypeRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
