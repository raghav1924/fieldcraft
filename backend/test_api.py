import unittest
from fastapi.testclient import TestClient
from backend.main import app


class TestFieldCraftAPI(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health_and_list_forms(self):
        health = self.client.get("/api/health")
        self.assertEqual(health.status_code, 200)
        self.assertEqual(health.json()["status"], "ok")

        res = self.client.get("/api/forms")
        self.assertEqual(res.status_code, 200)
        self.assertGreaterEqual(len(res.json()), 2)

    def test_create_and_delete_form(self):
        payload = {
            "id": "custom-test-1",
            "name": "Test Bio Field",
            "mode": "autogrow",
            "fieldSizingContent": True,
            "userPseudoValidation": True,
            "parentHasHighlight": True,
            "minHeightRem": 3.0,
            "maxHeightRem": 10.0,
            "accentColor": "#10B981",
            "caretColor": "#6366F1",
        }
        created = self.client.post("/api/forms", json=payload)
        self.assertEqual(created.status_code, 201)
        deleted = self.client.delete("/api/forms/custom-test-1")
        self.assertEqual(deleted.status_code, 200)


if __name__ == "__main__":
    unittest.main()
