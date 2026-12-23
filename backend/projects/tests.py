from django.test import TestCase
from django.db import IntegrityError, transaction

from .models import (
    Language,
    Priority,
    Project,
    ProjectTranslation,
    PublicationStatus,
    WorkStatus,
)

# Create your tests here.
class ProjectTests(TestCase):
    
    def setUp(self):
        self.project = Project.objects.create(slug="divaro",)

    def translate(self,language):
        return self.project.translation.create(language=language,title="Divaro",summary="Demo")
    
    def test_slug_is_unique(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            Project.objects.create(slug="divaro")

    def test_three_languages_share_one_project(self):
        for language in Language.values:
            self.translate(language)

        self.assertEqual(self.project.translation.count(),3)

    def test_duplicate_language_is_rejected(self):
        self.translate(Language.FA)
        with self.assertRaises(IntegrityError), transaction.atomic():
            self.translate(Language.FA)
            
    def test_completion_does_not_publish(self):
        fa = self.translate(Language.FA)
        self.project.status = WorkStatus.COMPLETED
        self.project.save()
        fa.refresh_from_db()

        self.assertEqual(fa.publication_status,PublicationStatus.DRAFT)

    def test_approval_is_per_language(self):
        fa = self.translate(Language.FA)
        en = self.translate(Language.EN)

        fa.publication_status = PublicationStatus.APPROVED
        fa.save()

        fa.refresh_from_db()
        en.refresh_from_db()
        
        self.assertEqual(fa.publication_status,PublicationStatus.APPROVED,)
        self.assertEqual(en.publication_status,PublicationStatus.DRAFT,)
        
    def test_database_rejects_invalid_values(self):
        fa = self.translate(Language.FA)
        for obj, field in [
            (self.project, "status"),
            (self.project, "priority"),
            (fa, "language"),
            (fa, "publication_status"),
        ]:
            with self.subTest(field=field):
                with self.assertRaises(IntegrityError), transaction.atomic():
                    setattr(obj, field, "xx")
                    obj.save(update_fields=[field],)
                    
    def test_project_deletion_removes_translations(self):
        fa = self.translate(Language.FA)
        self.project.delete()
        self.assertFalse(ProjectTranslation.objects.filter(pk=fa.pk,).exists())
        
    def test_project_default_values(self):
        self.project.refresh_from_db()
        self.assertEqual(self.project.status,WorkStatus.PLANNED,)
        self.assertEqual(self.project.priority,Priority.NORMAL,)
        self.assertEqual(self.project.private_notes,"",)


    def test_same_language_for_different_projects(self):
        self.translate(Language.FA)
        other = Project.objects.create(slug="online-tech",)
        other.translation.create(language=Language.FA,title="آنلاین تک",summary="معرفی فروشگاه در پورتفولیو",)
        persian_entries = ProjectTranslation.objects.filter(language=Language.FA,)
        self.assertCountEqual(
            persian_entries.values_list("project_id",flat=True,),
            [self.project.pk, other.pk],
        )
        



