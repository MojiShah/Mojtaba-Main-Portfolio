from django.contrib import admin
from django.db.models import Count, Q
from django.utils import timezone

from tasks.models import TaskStatus
from tasks.queries import progress_percent

from .models import (
    Project,
    ProjectTranslation,
    PublicationStatus,
)
# Register your models here.

@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("slug","status","priority","progress",)
    list_filter = ("status","priority",)
    search_fields = ("slug",)
    readonly_fields = ("progress","created_at","updated_at",)

    def get_queryset(self, request):
        return super().get_queryset(request).annotate(
            total=Count("tasks"),
            done=Count("tasks",filter=Q(tasks__status=TaskStatus.DONE,),),
        )
        
    @admin.display(description="Progress")
    def progress(self, obj):
        if not obj or not obj.pk:
            return "0%"
        
        return f"{progress_percent(obj.done,obj.total)}%"
    
@admin.register(ProjectTranslation)
class TranslationAdmin(admin.ModelAdmin):
    list_display = ("title","project","language","publication_status",)
    list_filter = ("language","publication_status",)
    search_fields = ("title","project__slug",)
    list_select_related = ("project",)
    readonly_fields = ("publication_status","updated_at",)
    actions = ("approve","withdraw",)
    
    @admin.action(
        permissions=["change"],
        description="Approve selected translations",
    )
    def approve(self, request, queryset):
        count = queryset.filter(publication_status=PublicationStatus.DRAFT,
        ).update(
            publication_status=PublicationStatus.APPROVED,
            updated_at=timezone.now(),
        )
        self.message_user(request,f"Approved: {count}",)

    @admin.action(
        permissions=["change"],
        description="Return to draft",
    )
    def withdraw(self, request, queryset):
        count = queryset.filter(publication_status=PublicationStatus.APPROVED,
        ).update(
            publication_status=PublicationStatus.DRAFT,
            updated_at=timezone.now(),
        )
        self.message_user(request,f"Withdrawn: {count}",)
