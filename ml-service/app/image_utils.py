from PIL import Image
from io import BytesIO


def get_image_details(image_data):

    image = Image.open(BytesIO(image_data))

    return {
        "format": image.format,
        "width": image.width,
        "height": image.height,
        "mode": image.mode
    }