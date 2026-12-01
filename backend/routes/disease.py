import os
from fastapi import APIRouter, UploadFile, File, Form
from fastapi.responses import JSONResponse

from backend.services.disease_service import (
    identify_disease_with_plantnet
)


router = APIRouter()


@router.post("/disease/predict")
async def predict_disease(
    file: UploadFile = File(...),
    organ: str = Form("auto")
):

    # Validate image format
    allowed_types = [
        "image/jpeg",
        "image/png"
    ]

    if file.content_type not in allowed_types:
        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": "Please upload a JPG or PNG image"
            }
        )

    # Validate plant organ
    allowed_organs = [
        "auto",
        "leaf",
        "flower",
        "fruit",
        "bark"
    ]

    if organ not in allowed_organs:
        return JSONResponse(
            status_code=400,
            content={
                "success": False,
                "message": "Invalid plant organ selected"
            }
        )

    try:
        image_bytes = await file.read()

        if not image_bytes:
            return JSONResponse(
                status_code=400,
                content={
                    "success": False,
                    "message": "Uploaded image is empty"
                }
            )

        # Pl@ntNet allows a maximum total POST size
        # of 50 MB. Keep a smaller application limit.
        if len(image_bytes) > 10 * 1024 * 1024:
            return JSONResponse(
                status_code=413,
                content={
                    "success": False,
                    "message": "Image size must be below 10 MB"
                }
            )

        filename = os.path.basename(
            file.filename or "plant_image.jpg"
        )

        result = await identify_disease_with_plantnet(
            image_bytes=image_bytes,
            filename=filename,
            content_type=file.content_type,
            organ=organ
        )

        if not result.get("success"):
            return JSONResponse(
                status_code=502,
                content=result
            )

        return result

    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "message": str(e)
            }
        )

    finally:
        await file.close()