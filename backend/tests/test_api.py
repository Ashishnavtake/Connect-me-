from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_sentiment_positive() -> None:
    response = client.post(
        "/api/v1/sentiment",
        json={"text": "The system is better, faster, and easier to trust."},
    )
    assert response.status_code == 200
    assert response.json()["label"] == "positive"
