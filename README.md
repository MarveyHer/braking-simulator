# Locomotive Pneumatic Braking Simulator

A small web simulator of a locomotive pneumatic air brake system. It shows how pressure changes in the brake pipe and brake cylinder move the brake shoe against the wheel. A hydraulic car brake module is included for comparison.

## What is simulated

- Driver's brake valve, brake pipe, auxiliary reservoir and air distributor states (charging and braking).
- Brake cylinder piston, rigging, brake shoe and wheel motion with live pressure readouts.
- Hydraulic car brake with pedal, master cylinder, caliper pistons and rotor.
- Animated airflow and wheel rotation driven by a 0-100% slider.
- Per-component explanations in Russian.

## Stack

React, TypeScript, Vite, Tailwind CSS, motion.

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at http://localhost:3000.

## License

MIT. See [LICENSE](LICENSE).
