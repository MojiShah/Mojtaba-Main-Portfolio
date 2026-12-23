from django.urls import reverse

from rest_framework.test import APITestCase

from .models import (
    Language,
    Project,
    ProjectTranslation,
    PublicationStatus,
)

class PublicProjectTests(APITestCase):
    def setUp(self):
        self.project = Project.objects.create(
            slug="divaro",
            private_notes="PRIVATE-NOTE",
            live_url="https://example.com/divaro/",
        )

        self.fa = self.project.translation.create(
            language=Language.FA,
            title="دیوارو",
            summary="معرفی فارسی",
            publication_status=PublicationStatus.APPROVED,
        )

        self.en = self.project.translation.create(
            language=Language.EN,
            title="Divaro",
            summary="EN-DRAFT",
        )

        self.url = reverse("public-project-detail",args=["fa", "divaro"],)
        
    # خروجی دقیقاً همان پنج فیلد مجاز را داشته باشد
    def test_only_public_fields(self):
        task = self.project.tasks.create(title="PRIVATE-TASK",)
        task.evidence.create(url="https://example.com/private",)

        with self.assertNumQueries(1):
            response = self.client.get(self.url)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.json(),
            {
                "slug": "divaro",
                "language": "fa",
                "title": "دیوارو",
                "summary": "معرفی فارسی",
                "live_url": self.project.live_url,
            },
        )

        self.assertIn("no-store",response["Cache-Control"],)
        
    #	پیش‌نویس و پروژه ناموجود پاسخ یکسان داشته باشند
    def test_draft_and_missing_are_indistinguishable(self):
        bodies = []
        for language, slug in [
            ("en", "divaro"),
            ("ar", "divaro"),
            ("fa", "missing"),
        ]:
            url = reverse("public-project-detail",args=[language, slug],)
            response = self.client.get(url)
            self.assertEqual(response.status_code, 404)
            bodies.append(response.json())
            self.assertNotIn(b"EN-DRAFT",response.content,)
            self.assertNotIn(b"PRIVATE-NOTE",response.content,)
            
        self.assertEqual(bodies,[bodies[0]] * 3,)
        self.assertEqual(set(bodies[0]),{"detail"},)
        
    #	جلوگیری از تغییر اطلاعات از مسیر عمومی
    def test_no_writes(self):
        for method in ("post","put","patch","delete",):
            response = getattr(self.client,method,)(self.url)
            self.assertEqual(response.status_code,405,)
    
    # تغییر معرفی نیازمند تأیید مجدد باشد       
    def test_edit_requires_approval_again(self):
        self.en.publication_status = PublicationStatus.APPROVED
        self.en.save()

        self.fa.summary = "NEW SUMMARY"
        self.fa.save()
        self.fa.refresh_from_db()

        self.assertEqual(self.fa.publication_status,PublicationStatus.DRAFT,)
        self.assertEqual(self.client.get(self.url).status_code,404,)
        
        self.en.refresh_from_db()
        self.assertEqual(self.en.publication_status,PublicationStatus.APPROVED,)

        self.fa.publication_status = PublicationStatus.APPROVED
        self.fa.save(update_fields=["publication_status"],)

        self.assertEqual(self.client.get(self.url).json()["summary"],"NEW SUMMARY",)
        
    # تغییر مستقیم ORM هم تأیید قبلی را لغو کند
    def test_bulk_edit_also_resets_approval(self):
        ProjectTranslation.objects.filter(pk=self.fa.pk,).update(title="NEW",)
        self.assertEqual(self.client.get(self.url).status_code,404,)
    
    # تغییر آدرس مشترک تأیید تمام زبان‌ها را لغو کند    
    def test_shared_url_change_resets_all_languages(self):
        self.en.publication_status = PublicationStatus.APPROVED
        self.en.save()
        self.project.live_url = "https://example.com/new/"
        self.project.save()
        self.assertFalse(
            self.project.translation.filter(
                publication_status=PublicationStatus.APPROVED,
            ).exists()
        )

    # تغییر یادداشت خصوصی روی انتشار اثر نگذارد
    def test_private_note_change_preserves_approval(self):
        self.project.private_notes = "CHANGED"
        self.project.save()
        self.assertEqual(self.client.get(self.url).status_code,200,)
        
    #     عملیات	پاسخ مورد انتظار
    # مشاهده آدرس اولیه	200
    # تغییر Slug	بازگشت به Draft
    # مشاهده آدرس قدیمی	404
    # مشاهده آدرس جدید قبل از تأیید	404
    # مشاهده آدرس جدید بعد از تأیید	200
    def test_slug_change_resets_approval(self):
        self.assertEqual(self.client.get(self.url).status_code,200,)
        self.project.slug = "divaro-new"
        self.project.save(update_fields=["slug", "updated_at"],)
        self.fa.refresh_from_db()
        self.assertEqual(self.fa.publication_status,PublicationStatus.DRAFT,)
        
        new_url = reverse("public-project-detail",args=["fa", self.project.slug],)
        self.assertEqual(self.client.get(self.url).status_code,404,)
        self.assertEqual(self.client.get(new_url).status_code,404,)

        self.fa.publication_status = PublicationStatus.APPROVED
        self.fa.save(update_fields=["publication_status","updated_at",],)
        self.assertEqual(self.client.get(new_url).status_code,200,)

