from django.contrib import admin

from .models import (
    ChecklistItem,
    Evidence,
    Task,
)


class ChecklistInline(admin.TabularInline):
    model = ChecklistItem
    extra = 0


class EvidenceInline(admin.TabularInline):
    model = Evidence
    extra = 0


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title","project","status","updated_at",)
    list_filter = ("status","project",)
    search_fields = ("title","project__slug",)
    list_select_related = ("project",)
    readonly_fields = ("created_at","updated_at",)
    inlines = (ChecklistInline,EvidenceInline,)