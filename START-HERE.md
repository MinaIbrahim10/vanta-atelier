# Start VANTA correctly

Do **not** double-click `index.html`. This is a React + TypeScript + Vite project, so the source must be served by Vite during development.

## Windows
Double-click `RUN-WINDOWS.bat`, or open PowerShell in this folder and run:

```powershell
npm install
npm run dev
```

Then open the localhost URL printed by Vite, normally `http://localhost:5173/`.

## Linux / macOS

```bash
chmod +x RUN-LINUX.sh
./RUN-LINUX.sh
```

or:

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Never use `file:///.../index.html` to preview this Vite project.
