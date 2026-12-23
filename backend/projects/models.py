from django.db import models


class WorkStatus(models.TextChoices):
    PLANNED = "planned", "Planned"
    IN_PROGRESS = "in_progress", "In progress"
    PAUSED = "paused", "Paused"
    COMPLETED = "completed", "Completed"


class Priority(models.TextChoices):
    LOW = "low", "Low"
    NORMAL = "normal", "Normal"
    HIGH = "high", "High"


class Language(models.TextChoices):
    FA = "fa", "فارسی"
    EN = "en", "English"
    AR = "ar", "العربية"


class PublicationStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    APPROVED = "approved", "Approved"

class Project(models.Model):
    slug = models.SlugField(max_length=100,unique=True)
    live_url = models.URLField(max_length=500,blank=True,default="",)
    status = models.CharField(
        max_length=20,
        choices=WorkStatus.choices,
        default=WorkStatus.PLANNED
    )
    priority = models.CharField(
        max_length=10,
        choices=Priority.choices,
        default=Priority.NORMAL
    )
    private_notes = models.TextField(blank=True,default="")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        constraints = [
            models.CheckConstraint(
                condition=models.Q(status__in=WorkStatus.values),
                name="project_valid_status"
            ),
            models.CheckConstraint(
                condition=models.Q(priority__in=Priority.values),
                name="project_valid_priority"
            ),
        ]
        
    def __str__(self):
        return self.slug
    
class ProjectTranslation(models.Model):
    project = models.ForeignKey(Project,on_delete=models.CASCADE,related_name="translation")
    language = models.CharField(max_length=2,choices=Language.choices)
    title = models.CharField(max_length=160)
    summary = models.TextField()
    publication_status = models.CharField(
        max_length=12,
        choices=PublicationStatus.choices,
        default=PublicationStatus.DRAFT)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["project", "language"],name="unique_project_language",),
            models.CheckConstraint(
                condition=models.Q(language__in=Language.values),
                name="translation_valid_language",
            ),
            models.CheckConstraint(
                condition=models.Q(publication_status__in=PublicationStatus.values),
                name="translation_valid_publication",
            ),
        ]
        
    def __str__(self):
        return (
            f"{self.project_id} / " 
            f"{self.language} / "
            f"{self.title}"
        )
