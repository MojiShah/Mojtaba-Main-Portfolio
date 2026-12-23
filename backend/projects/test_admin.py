from secrets import token_urlsafe

from django.contrib.auth import get_user_model
from django.test import Client, TestCase
from django.urls import reverse

from .models import Project, PublicationStatus


class AdminTests(TestCase):

    def setUp(self):
        self.owner = get_user_model().objects.create_superuser(username="owner",)
        self.client.force_login(self.owner)
        self.project = Project.objects.create(
            slug="divaro",
            private_notes="PRIVATE",
        )
        self.public_url = "/api/v1/public/fa/projects/divaro/"

    # ورود ادمین
    def test_admin_requires_staff(self):
        url = reverse("admin:projects_project_changelist",)
        self.client.logout()
        self.assertRedirects(self.client.get(url),f"/admin/login/?next={url}",)
        user = get_user_model().objects.create_user(username="visitor",)
        self.client.force_login(user)
        self.assertEqual(self.client.get(url).status_code,302,)

        user.is_staff = True
        user.save()
        self.assertEqual(self.client.get(url).status_code,403,)

    # محدودیت دسترسی
    def test_approval_and_withdrawal(self):
        url = reverse("admin:projects_projecttranslation_changelist",)
        response = self.client.post(
            reverse("admin:projects_projecttranslation_add",),
            {
                "project": self.project.pk,
                "language": "fa",
                "title": "دیوارو",
                "summary": "معرفی فارسی",
                "publication_status": "approved",
            },
        )
        self.assertRedirects(response, url)
        fa = self.project.translation.get(language="fa",)
        self.assertEqual(fa.publication_status,PublicationStatus.DRAFT,)
        self.assertEqual(self.client.get(self.public_url).status_code,404,)
        for action, expected in [("approve", 200),("withdraw", 404),]:
            result = self.client.post(url,{"action": action,"_selected_action": [fa.pk],},)
            self.assertRedirects(result, url)
            response = self.client.get(self.public_url)
            self.assertEqual(response.status_code,expected,)
            self.assertNotIn(b"PRIVATE",response.content,)

    #  تأیید انتشار
    def test_task_inlines_and_progress(self):
        result = self.client.post(
            reverse("admin:tasks_task_add"),
            {
                "project": self.project.pk,
                "title": "Review",
                "status": "done",

                "checklist-TOTAL_FORMS": "1",
                "checklist-INITIAL_FORMS": "0",
                "checklist-0-title": "Run tests",
                "checklist-0-is_done": "on",

                "evidence-TOTAL_FORMS": "1",
                "evidence-INITIAL_FORMS": "0",
                "evidence-0-url": "https://example.com/commit/abc",
            },
        )
        self.assertRedirects(result,reverse("admin:tasks_task_changelist"),)
        task = self.project.tasks.get()
        self.assertTrue(task.checklist.get().is_done,)
        self.assertEqual(task.evidence.count(),1,)
        self.project.tasks.create(title="Pending",)
        page = self.client.get(reverse("admin:projects_project_changelist"),)
        self.assertContains(page, "50%")

    #  ثبت وظایف
    def test_login_and_create_project(self):
        password = token_urlsafe(24)
        self.owner.set_password(password)
        self.owner.save()
        
        browser = Client(enforce_csrf_checks=True,)
        login = reverse("admin:login")
        browser.get(login)
        result = browser.post(
            login,
            {
                "username": self.owner.username,
                "password": password,
                "csrfmiddlewaretoken": browser.cookies["csrftoken"].value,
                "next": "/admin/",
            },
        )
        self.assertRedirects(result, "/admin/")
        add = reverse("admin:projects_project_add",)
        self.assertEqual(browser.get(add).status_code,200,)
        data = {
            "slug": "demo",
            "status": "planned",
            "priority": "normal",
        }
        self.assertEqual(browser.post(add, data).status_code,403,)
        data["csrfmiddlewaretoken"] = browser.cookies["csrftoken"].value
        result = browser.post(add, data)
        self.assertRedirects(result,reverse("admin:projects_project_changelist"),)
        self.assertTrue(Project.objects.filter(slug="demo",).exists(),)