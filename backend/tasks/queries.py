from django.db.models import Count, Q

from projects.models import Project

from .models import TaskStatus

def progress_percent(done:int,total:int) -> int:
    return 100 * done // total if total else 0

def project_progress(project:Project) -> int:
    counts = project.tasks.aggregate(
        total = Count("pk"),
        done = Count("pk",filter=Q(status=TaskStatus.DONE)),
    )
    
    return progress_percent(counts["done"],counts["total"],)

