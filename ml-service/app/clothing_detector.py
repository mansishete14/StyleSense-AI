
from PIL import Image
from io import BytesIO
import colorsys


# Fashion colour palette
FASHION_COLORS = {
    "Black": (20, 20, 20),
    "White": (245, 245, 245),
    "Grey": (128, 128, 128),
    "Charcoal": (54, 69, 79),
    "Red": (220, 20, 60),
    "Maroon": (128, 0, 40),
    "Pink": (255, 105, 180),
    "Baby Pink": (244, 194, 194),
    "Peach": (255, 190, 150),
    "Orange": (255, 140, 0),
    "Burnt Orange": (204, 85, 0),
    "Mustard Yellow": (204, 153, 0),
    "Golden Yellow": (255, 190, 0),
    "Golden Ochre": (204, 119, 34),
    "Yellow": (255, 230, 0),
    "Olive Green": (128, 128, 0),
    "Green": (0, 128, 0),
    "Sage Green": (156, 175, 136),
    "Mint Green": (152, 255, 152),
    "Navy Blue": (0, 0, 128),
    "Royal Blue": (65, 105, 225),
    "Sky Blue": (135, 206, 235),
    "Lavender": (181, 126, 220),
    "Purple": (128, 0, 128),
    "Brown": (139, 69, 19),
    "Beige": (222, 205, 180),
    "Cream": (255, 253, 208),
    "Tan": (210, 180, 140),
}


def get_clothing_crop(image):
    width, height = image.size

    # Focus on the central clothing area.
    left = int(width * 0.25)
    right = int(width * 0.75)
    top = int(height * 0.40)
    bottom = int(height * 0.98)

    return image.crop((left, top, right, bottom))


def detect_dominant_colors(image_data, number_of_colors=5):
    image = Image.open(BytesIO(image_data)).convert("RGB")

    image = get_clothing_crop(image)
    image.thumbnail((250, 250))

    quantized = image.quantize(colors=number_of_colors)
    palette = quantized.getpalette()
    color_counts = quantized.getcolors()

    total_pixels = sum(count for count, _ in color_counts)

    dominant_colors = []

    for count, color_index in sorted(color_counts, reverse=True):
        start = color_index * 3
        rgb = tuple(palette[start:start + 3])

        dominant_colors.append({
            "rgb": list(rgb),
            "percentage": round(count / total_pixels * 100, 2)
        })

    return dominant_colors


def get_color_name(rgb):
    closest_color = min(
        FASHION_COLORS,
        key=lambda color: sum(
            (a - b) ** 2
            for a, b in zip(rgb, FASHION_COLORS[color])
        )
    )

    return closest_color
