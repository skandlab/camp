import os
from PIL import Image


def __crop_image__(image_path: str):
    image_obj = Image.open(image_path)
    image_obj.crop((5, 5, image_obj.width - 5, image_obj.height - 5)).save(image_path)


if __name__ == "__main__":
    for root, _, filenames in os.walk("generated_images/"):
        for filename in filenames:
            __crop_image__(os.path.join(root, filename))
