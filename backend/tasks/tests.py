from django.db import IntegrityError, transaction
from django.test import TestCase

from projects.models import (
    Language,
    Project,
    PublicationStatus,
)

from .models import TaskStatus
from .queries import project_progress

# Create your tests here.

class TaskTests(TestCase):
    def setUp(self):
        self.project = Project.objects.create(slug="divaro",live_url="https://example.com/divaro/",)

    def test_portfolio_entries_share_one_destination(self):
        for language in Language.values:
            self.project.translation.create(language=language,title="Divaro",summary="Demo")
        urls = self.project.translation.values_list("project__live_url",flat=True)
        self.assertCountEqual(urls, ["https://example.com/divaro/"] * 3,)
        
    def test_empty_project(self):
        self.assertEqual(project_progress(self.project),0,)

    def test_checklist_does_not_finish_task(self):
        task = self.project.tasks.create(title="بررسی ورود کاربر",)
        task.checklist.create(title="تست رمز اشتباه",is_done=True,)
        task.refresh_from_db()
        self.assertEqual(task.status,TaskStatus.TODO,)
        self.assertFalse(task.evidence.exists(),)

    def test_review_and_evidence_do_not_publish(self):
        fa = self.project.translation.create(language=Language.FA,title="دیوارو",summary="آزمایشی",)
        task = self.project.tasks.create(title="ورود کاربر",status=TaskStatus.IN_REVIEW,)
        task.evidence.create(url="https://example.com/commit/abc123",)
        self.assertEqual(task.evidence.count(),1,)
        self.assertEqual(project_progress(self.project),0,)
        task.status = TaskStatus.DONE
        task.save()
        self.assertEqual(project_progress(self.project),100)
        fa.refresh_from_db()
        self.assertEqual(fa.publication_status,PublicationStatus.DRAFT,)
        
    def test_progress_is_scoped_to_project(self):
        self.project.tasks.create(title="A",status=TaskStatus.DONE,)
        self.project.tasks.create(title="B",)
        other = Project.objects.create(slug="online-tech",)
        other.tasks.create(title="C",)

        with self.assertNumQueries(1):
            self.assertEqual(project_progress(self.project),50,)
            
    def test_invalid_status(self):
        with self.assertRaises(IntegrityError),transaction.atomic():
            self.project.tasks.create(title="A",status="invalid")
            
    def test_project_progress_is_75_percent(self):
        for title in ("A", "B", "C"):
            self.project.tasks.create(title=title,status=TaskStatus.DONE,)

        self.project.tasks.create(title="D",status=TaskStatus.IN_PROGRESS,)
        self.assertEqual(project_progress(self.project),75)
