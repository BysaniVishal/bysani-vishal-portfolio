"""Turn a portrait photo into the two-tone halftone used in the hero.

    pip install opencv-python numpy mediapipe
    python scripts/halftone_portrait.py photo.jpg selfie_multiclass_256x256.tflite

The model is MediaPipe's selfie_multiclass_256x256 image segmenter. Everything runs locally.

The page background is the midtone: white dots carry light, ink dots carry shadow.
Writes to public/assets:
  portrait-dots.bin  Uint16 quadruples (x, y, radius, isWhite), x/y/radius as a share of
                     the width * 30000. Drawn by HalftonePortrait.js.
  portrait.webp      the same dots as a transparent image, for touch and reduced motion.
"""
import sys
from pathlib import Path

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as tasks
from mediapipe.tasks.python import vision

OUT = Path(__file__).resolve().parent.parent / 'public' / 'assets'
SIZE = 1600                                   # working resolution of the square photo
LEFT, TOP, RIGHT, BOTTOM = .28, .15, .775, .74  # crop, as a share of the photo
PITCH = 8.0                                   # distance between dots at working resolution
MID = .40                                     # tone that equals the page background
INK, WHITE = (104, 20, 8), (255, 255, 255)    # BGR


def smoothstep(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def blur(x, sigma):
    return cv2.GaussianBlur(x, (0, 0), sigma)


def segment(image, model):
    options = vision.ImageSegmenterOptions(
        base_options=tasks.BaseOptions(model_asset_buffer=Path(model).read_bytes()),
        output_confidence_masks=True,
    )
    rgb = mp.Image(image_format=mp.ImageFormat.SRGB, data=image[:, :, ::-1].copy())
    with vision.ImageSegmenter.create_from_options(options) as segmenter:
        masks = segmenter.segment(rgb).confidence_masks
        return [m.numpy_view().squeeze().copy() for m in masks]


def tone_map(image, masks):
    """Grey tones per region, so skin stays a midtone and the shirt stays brightest."""
    grey = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY).astype('f4') / 255
    background, hair, body, face, clothes = masks[:5]
    skin = blur(smoothstep(body + face, .3, .8), 6)
    hair = blur(smoothstep(hair, .3, .8), 4)
    clothes = blur(smoothstep(clothes, .3, .8), 4)
    detail = grey - blur(grey, 10)

    def stretch(mask, low, high):
        a, b = np.percentile(grey[mask > .9], [low, high])
        return np.clip((grey - a) / (b - a), 0, 1)

    tones = (
        (.06 + .74 * stretch(skin, 1, 99.5) ** .92 + detail * 1.25) * skin
        + (.04 + .40 * stretch(hair, 10, 99.7)) * hair
        + (.66 + .34 * stretch(clothes, 6, 92) + detail * 2.2) * clothes
    ) / (skin + hair + clothes + 1e-3)
    return np.clip(tones, 0, 1), smoothstep(1 - background, .6, .95)


def make_dots(tones, alpha):
    crop = np.s_[int(TOP * SIZE):int(BOTTOM * SIZE), int(LEFT * SIZE):int(RIGHT * SIZE)]
    tones, alpha = blur(tones, 2.1)[crop], blur(alpha, 2.1)[crop]
    h, w = tones.shape
    rng = np.random.default_rng(7)
    angle = np.deg2rad(30)
    reach = int(max(h, w) * 1.6 / PITCH)
    dots = []
    for i in range(-reach, reach):
        for j in range(-reach, reach):
            gx, gy = (i + .5 * (j % 2)) * PITCH, j * PITCH * .866
            x = gx * np.cos(angle) - gy * np.sin(angle) + w / 2
            y = gx * np.sin(angle) + gy * np.cos(angle) + h / 2
            if not (0 <= x < w and 0 <= y < h) or alpha[int(y), int(x)] < .3:
                continue
            tone, u, v = tones[int(y), int(x)], x / w, y / h
            white = tone >= MID
            strength = (tone - MID) / (1 - MID) if white else (MID - tone) / MID
            radius = PITCH * .53 * strength ** .475 * alpha[int(y), int(x)]
            if v > .45:  # shoulders and chest break up into loose dots
                keep = (1 - smoothstep(v, .62, 1)) * (1 - smoothstep(abs(u - .5), .34, .5))
                if rng.random() > keep ** .45:
                    continue
                radius *= keep ** .4
                drift = (1 - keep) ** 2 * PITCH * 1.4
                x += rng.normal() * drift
                y += abs(rng.normal()) * drift * 1.2
            if radius > PITCH * .09 and 0 <= x < w and 0 <= y < h:
                dots.append((x / w, y / w, radius / w, white))
    return np.array(dots), h / w


def render(dots, aspect, width=720, oversample=4):
    z = width * oversample
    colour = np.zeros((round(z * aspect), z, 3), 'f4')
    alpha = np.zeros(colour.shape[:2], 'f4')
    for x, y, r, white in dots:
        args = (int(x * z * 16), int(y * z * 16)), int(r * z * 16)
        cv2.circle(colour, *args, WHITE if white else INK, -1, cv2.LINE_8, 4)
        cv2.circle(alpha, *args, 1, -1, cv2.LINE_8, 4)
    size = (width, round(width * aspect))
    colour = cv2.resize(colour, size, interpolation=cv2.INTER_AREA)
    alpha = cv2.resize(alpha, size, interpolation=cv2.INTER_AREA)
    colour = colour / np.maximum(alpha, 1e-3)[..., None]
    return np.dstack([colour.clip(0, 255), alpha * 255]).round().astype('u1')


def main(photo, model):
    image = cv2.imdecode(np.fromfile(photo, np.uint8), cv2.IMREAD_COLOR)
    image = cv2.resize(image, (SIZE, SIZE), interpolation=cv2.INTER_LANCZOS4)
    dots, aspect = make_dots(*tone_map(image, segment(image, model)))
    packed = dots * [30000, 30000, 30000, 1]
    packed.round().astype('<u2').tofile(OUT / 'portrait-dots.bin')
    cv2.imencode('.webp', render(dots, aspect), [cv2.IMWRITE_WEBP_QUALITY, 82])[1].tofile(OUT / 'portrait.webp')
    print(f'{len(dots)} dots, height/width = {aspect:.4f}')


if __name__ == '__main__':
    main(*sys.argv[1:3])
