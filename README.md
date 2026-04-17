# JSONL Editor

A minimal cross-platform desktop app for browsing and editing JSONL files. Each line in the file is a "document"; you can edit and save any field in any of the lines.

![Electron](https://img.shields.io/badge/Electron-41-47848F)

## Features

- Open any `.jsonl` file and browse the lines in the sidebar
- Lines are labeled by their first field value (e.g. `id`)
- Click a line to view and edit all fields in that line
- Save edits back to the file in-place ("Save" button or Ctrl+S)

## Usage

```bash
npm install
npm start
```

## Development

```bash
npm start
```

## Building

To package the app as a standalone executable, install and use [electron-builder](https://www.electron.build/):

```bash
npm install --save-dev electron-builder
npx electron-builder --linux   # or --mac / --win
```

The output will be in the `dist/` directory.

## License

MIT
