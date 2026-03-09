package ea.metamodel.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "relation_types")
public class RelationType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @ManyToOne
    @JoinColumn(name = "source_object_type_id")
    private ObjectType sourceObjectType;

    @ManyToOne
    @JoinColumn(name = "target_object_type_id")
    private ObjectType targetObjectType;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public ObjectType getSourceObjectType() { return sourceObjectType; }
    public void setSourceObjectType(ObjectType sourceObjectType) { this.sourceObjectType = sourceObjectType; }
    public ObjectType getTargetObjectType() { return targetObjectType; }
    public void setTargetObjectType(ObjectType targetObjectType) { this.targetObjectType = targetObjectType; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
