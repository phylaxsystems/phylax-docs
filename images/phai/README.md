# Phai Slack screenshots

The full screenshots were supplied by the requester. The `-alert.png` and
`-reply.png` files are lossless rectangular crops at the Slack reply divider.
No pixels are redrawn, resized, omitted, or added. Stacking the two parts
reconstructs the original image exactly. Both replies retain their diagrams.

| Original | Size | Split row | SHA-256 |
| --- | --- | --- | --- |
| alerting-settlement.png | 1792 × 2222 | 960 | 36bd5588dca55d364351a18c2a94a3050dff03051af67790f1c1ec5cab08dde8 |
| enforcement-treasury.png | 1240 × 2440 | 970 | f67ce7e60024bcfae9c30b6e52709f726e16f5f426a5ddf8207ab606e64f719e |

Website filenames have an additional `phai-` prefix. Crop coordinates are
`(0, 0, width, split)` for the alert and `(0, split, width, height)` for the reply,
with the right and bottom bounds exclusive. The full originals are retained.
