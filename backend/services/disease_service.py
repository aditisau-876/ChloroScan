import os
import httpx


PLANTNET_API_KEY = os.getenv("PLANTNET_API_KEY")

PLANTNET_DISEASE_URL = (
    "https://my-api.plantnet.org/v2/diseases/identify"
)


async def identify_disease_with_plantnet(
    image_bytes: bytes,
    filename: str,
    content_type: str,
    organ: str = "auto"
):
    """
    Identify possible diseases or pests from a plant image
    using the Pl@ntNet disease identification API.
    """

    if not PLANTNET_API_KEY:
        return {
            "success": False,
            "message": "PLANTNET_API_KEY is not configured"
        }

    try:
        params = {
            "api-key": PLANTNET_API_KEY,
            "lang": "en",
            "nb-results": 5
        }

        files = [
            (
                "images",
                (
                    filename,
                    image_bytes,
                    content_type
                )
            )
        ]

        data = {
            "organs": organ
        }

        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                PLANTNET_DISEASE_URL,
                params=params,
                files=files,
                data=data
            )

        response.raise_for_status()

        result = response.json()

        predictions = []

        for item in result.get("results", [])[:5]:
            score = float(item.get("score", 0))

            predictions.append({
                "eppo_code": item.get("name"),
                "description": item.get("description"),
                "confidence": round(score * 100, 2),
                "related_images": item.get("images", [])
            })

        top_score = (
            predictions[0]["confidence"]
            if predictions
            else 0
        )

        if not predictions or top_score < 20:
            assessment = "inconclusive"
            confidence_level = "low"
        elif top_score < 60:
            assessment = "possible_match"
            confidence_level = "moderate"
        else:
            assessment = "strong_match"
            confidence_level = "high"

        return {
            "success": True,
            "matches_found": len(predictions) > 0,
            "assessment": assessment,
            "confidence_level": confidence_level,
            "predictions": predictions,
        }

    except httpx.HTTPStatusError as e:
        return {
            "success": False,
            "message": (
                f"Pl@ntNet API error: "
                f"{e.response.status_code} - "
                f"{e.response.text}"
            )
        }

    except Exception as e:
        return {
            "success": False,
            "message": str(e)
        }