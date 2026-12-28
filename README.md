# channel-breaking-desk

Dry-run and shadow configuration for the legacy Breaking Desk composition. There is no YouTube channel, publish workflow, upload code, or publishing credential. Legacy branding in the video, metadata, and answer text is retained for parity only.

The legacy slots are **08:00 and 18:00 IST**. `START_BREAKING_DESK` defaults to `2099-01-01`; the scheduled shadow workflow compares both slots after the evening slot when a start date is configured. Secret-using workflows only run on schedule or dispatch, and need only `WINPLAYBOX_PRIVATE_TOKEN` to install the pinned packages.

## Local checks

```sh
npm ci
VIDEO_CORE_DIR=../video-core-yt STYLE_KINETIC_EXPLAINER_DIR=../style-kinetic-explainer npm run private
npm run check
python3 -m venv output/venv
output/venv/bin/python -m pip install edge-tts==7.4.2
PYTHON="$PWD/output/venv/bin/python" ./scripts/golden.sh
```

Posts **1, 2, 10, 20, 30** are fixtures, not published or upcoming posts. The golden check uses the same Edge clips (`hi-IN-MadhurNeural`, `+5%`) in both renders to isolate renderer differences. As in Chakra, clips that would be cut off are sped up without changing pitch. The check finalizes both audio mixes independently, compares every overlapping frame, and checks the metadata and answer text byte-for-byte. Results go to `output/golden/results.json`. The pinned Remotion checkout is left unchanged.