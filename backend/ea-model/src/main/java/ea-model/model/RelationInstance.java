package ea.model.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "relations")
public class RelationInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "relation_type_id")
    private Long relationTypeId;

    @Column(name = "source_object_id")
    private Long sourceObjectId;

    @Column(name = "target_object_id")
    private Long targetObjectId;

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
    public Long getRelationTypeId() { return relationTypeId; }
    public void setRelationTypeId(Long relationTypeId) { this.relationTypeId = relationTypeId; }
    public Long getSourceObjectId() { return sourceObjectId; }
    public void setSourceObjectId(Long sourceObjectId) { this.sourceObjectId = sourceObjectId; }
    public Long getTargetObjectId() { return targetObjectId; }
    public void setTargetObjectId(Long targetObjectId) { this.targetObjectId = targetObjectId; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
