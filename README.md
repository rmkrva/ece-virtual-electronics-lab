# ECE Virtual Electronics Laboratory (ECE-VEL)

Browser-based, modular educational circuit simulator. First release focuses on rectifiers.

## Run locally
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run a local web server (ES modules require HTTP):
   - Python: `python -m http.server 8000`
4. Open `http://localhost:8000`.

## GitHub Pages deployment
1. Create a GitHub repository named `ece-virtual-electronics-lab`.
2. Upload the contents of this folder to the repository root (not the ZIP itself).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Current first version
- Half-wave rectifier with resistive load.
- Half-wave rectifier with capacitor filter.
- Animated conventional-current particles.
- Forward/reverse diode state.
- Capacitor charge/discharge state.
- Input/output oscilloscope plots.
- Adjustable source peak voltage, frequency, load resistance, capacitor, diode drop and animation speed.
- Average, RMS, peak, ripple, load current and ripple-factor estimates.

## Project structure
- `index.html` — laboratory dashboard
- `css/style.css` — responsive interface
- `js/app.js` — application controller
- `js/core/` — reusable circuit drawing, waveform plotting and math
- `js/experiments/` — experiment simulation models

## Important model note
This is an educational time-domain approximation, not a SPICE-grade circuit solver. The rectifier model is suitable for visualizing the basic charge/discharge behaviour. Validate calculations against the prescribed laboratory theory before using measured values in formal assessment.
