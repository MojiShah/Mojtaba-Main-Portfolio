from django.db.models import Count, Q

from projects.models import Project

from .models import TaskStatus

def project_progress(project:Project) -> int:
    counts = project.tasks.aggregate(
        total = Count("pk"),
        done = Count("pk",filter=Q(status=TaskStatus.DONE)),
    )
    
    if not counts["total"]:
        return 0
    
    return 100 * counts["done"] // counts["total"]