# Photograph attribution

`kenya-dairy.webp` is a resized and compressed derivative of **Smallholder Dairy Farmer.jpg** by **LishaBora2017** (19 June 2017), available from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Smallholder_Dairy_Farmer.jpg).

Source: https://upload.wikimedia.org/wikipedia/commons/a/a8/Smallholder_Dairy_Farmer.jpg

License: [Creative Commons Attribution-ShareAlike 4.0 International](https://creativecommons.org/licenses/by-sa/4.0/). This derivative remains under CC BY-SA 4.0. It is displayed with responsive cropping and decorative overlays. The repository's MIT license applies to application code, not this photograph.

The photograph illustrates dairy farming in Kenya. Neither the photographer, the people depicted, nor LishaBora endorse or partner with Maziwa Bila Hasara. It is not a photograph of an app user or their registered animals.

The optimized image is served from this repository and precached with the app shell. No third-party image requests are made by the app.

## Youth farming illustrations

`youth-milking.webp` and `youth-collection.webp` were generated for Maziwa Bila Hasara on 30 October 2026 with the built-in image-generation tool. They show fictional adult young farmers in a Kenyan dairy context and are explicitly labelled **AI-created illustration** in English and Kiswahili. These two assets are separate from the licensed documentary photograph above. They are not documentary evidence or app-user testimonials. The final prompts are preserved in [YOUTH-IMAGE-PROMPTS.md](YOUTH-IMAGE-PROMPTS.md).

The three-slide gallery begins with youth milking, then collection preparation, then the original documentary photograph. Full scenes and captions are kept separate so controls and text do not obscure the farming activity.

## Mobile application icons

`icons/icon-192.png`, `icons/icon-512.png`, `icons/apple-touch-icon.png` and `icons/maskable-512.png` reproduce the existing `icon.svg` M monogram, cream foreground and gold dot on opaque forest green. The maskable version scales the foreground into Android's safe circle. These are application-code assets under the repository's MIT licence, not photographs or additional AI-created imagery.

Regenerate with `python3 scripts/generate-icons.py` (Pillow is a developer-only requirement; the web app has no runtime dependency). Platform launchers apply their own outer icon shapes.
