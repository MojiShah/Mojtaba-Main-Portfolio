from unittest.mock import patch

from django.db import OperationalError
from django.urls import reverse

from rest_framework.test import APITestCase


class HealthTests(APITestCase):

    def setUp(self):
        self.url = reverse("health")

    def test_public_health(self):
        with self.assertNumQueries(1):
            response = self.client.get(self.url)

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(),{"status": "ok"},)

    @patch("core.views.connection")
    def test_database_failure(self, db):
        secret = "private database details"
        db.cursor.side_effect = OperationalError(secret)
        response = self.client.get(self.url)
        db.cursor.assert_called_once()
        self.assertEqual(response.status_code, 503)
        self.assertEqual(response.json(),{"status": "unavailable"},)
        self.assertNotIn(secret,response.content.decode(),)

    def test_post_is_rejected(self):
        response = self.client.post(self.url,{},format="json",)
        self.assertEqual(response.status_code, 405)
        
    def test_put_is_rejected(self):
        response = self.client.put(self.url,{},format="json",)
        self.assertEqual(response.status_code, 405)

    def test_patch_is_rejected(self):
        response = self.client.put(self.url,{},format="json",)
        self.assertEqual(response.status_code, 405)

    def test_delete_is_rejected(self):
        response = self.client.delete(self.url)
        self.assertEqual(response.status_code, 405)