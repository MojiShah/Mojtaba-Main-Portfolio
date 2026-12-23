from django.db import models
from projects.models import Project

# Create your models here.

class TaskStatus(models.TextChoices):
    TODO = "todo", "To do"
    IN_PROGRESS = "in_progress", "In progress"
    IN_REVIEW = "in_review", "In review"
    DONE = "done", "Done"
    
class Task(models.Model):
    project = models.ForeignKey(Project,on_delete=models.CASCADE,related_name="tasks")
    title = models.CharField(max_length=200)
    status = models.CharField(max_length=16,choices=TaskStatus.choices,default=TaskStatus.TODO)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.CheckConstraint(condition=models.Q(status__in=TaskStatus.values),name="task_valid_status")
        ]
        
    def __str__(self):
        return self.title
    
class ChecklistItem(models.Model):
    task = models.ForeignKey(Task,on_delete=models.CASCADE,related_name="checklist")
    title = models.CharField(max_length=200)
    is_done = models.BooleanField(default=False)

class Evidence(models.Model):
    task = models.ForeignKey(Task,on_delete=models.CASCADE,related_name="evidence")
    url = models.URLField(max_length=500)
    
