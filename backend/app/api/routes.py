from fastapi import APIRouter

from app.api.schemas import SentimentRequest, SentimentResponse

router = APIRouter()

POSITIVE_WORDS = {
    "faster",
    "better",
    "great",
    "excellent",
    "smooth",
    "trust",
    "improved",
    "easier",
    "love",
    "strong",
}
NEGATIVE_WORDS = {
    "bad",
    "unstable",
    "worse",
    "slow",
    "issue",
    "problem",
    "serious",
    "broken",
    "risk",
    "alert",
}

@router.get("/ping")
def ping():
    return {"status": "alive", "message": "Backend is awake!"}


@router.post("/sentiment", response_model=SentimentResponse)
def sentiment(payload: SentimentRequest) -> SentimentResponse:
    tokens = payload.text.lower().replace(".", " ").replace(",", " ").split()
    positive_hits = sum(token in POSITIVE_WORDS for token in tokens)
    negative_hits = sum(token in NEGATIVE_WORDS for token in tokens)
    score = positive_hits - negative_hits

    if score > 0:
        label = "positive"
        confidence = min(0.55 + (score * 0.12), 0.98)
        summary = (
            "Signals are mostly positive, indicating confidence, speed gains, or improved user experience."
        )
    elif score < 0:
        label = "negative"
        confidence = min(0.55 + (abs(score) * 0.12), 0.98)
        summary = (
            "Signals are mostly negative, suggesting friction, instability, or operational concerns worth reviewing."
        )
    else:
        label = "neutral"
        confidence = 0.58
        summary = (
            "The language is balanced or ambiguous, so the model returned a neutral interpretation."
        )

    return SentimentResponse(label=label, confidence=confidence, summary=summary)
