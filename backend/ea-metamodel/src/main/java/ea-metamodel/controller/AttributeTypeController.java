package ea.metamodel.controller;

import ea.metamodel.model.AttributeType;
import ea.metamodel.service.AttributeTypeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attribute-types")
@CrossOrigin(origins = "*")
public class AttributeTypeController {

    private final AttributeTypeService service;

    public AttributeTypeController(AttributeTypeService service) {
        this.service = service;
    }

    @GetMapping
    public List<AttributeType> findAll() {
        return service.findAll();
    }

    @GetMapping("/object-type/{objectTypeId}")
    public List<AttributeType> findByObjectTypeId(@PathVariable Long objectTypeId) {
        return service.findByObjectTypeId(objectTypeId);
    }

    @GetMapping("/{id}")
    public AttributeType findById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    public AttributeType create(@RequestBody AttributeType attributeType) {
        return service.create(attributeType);
    }

    @PutMapping("/{id}")
    public AttributeType update(@PathVariable Long id, @RequestBody AttributeType attributeType) {
        return service.update(id, attributeType);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    @GetMapping("/{id}/usage-impact")
    public List<AttributeType> getUsageImpact(@PathVariable Long id) {
        return service.findUsageImpact(id);
    }
}
