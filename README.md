# React Native Paper for Web POC

This project demonstrates how to use [React Native Paper](https://reactnativepaper.com/) and [react-native-paper-dates](https://github.com/web-ridge/react-native-paper-dates) in a React web application, following the official [React Native Paper guide for web](https://callstack.github.io/react-native-paper/docs/guides/react-native-web).

## Features
- Material Design components for web
- Date picker using `react-native-paper-dates` (Note: not fully accessible for web)
- Custom icon mapping for web compatibility

## Getting Started

1. Install dependencies:
   ```sh
   npm install
   ```
2. Start the development server:
   ```sh
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
- `src/App.js`: Main example page with date picker
- `webpack.config.js`: Webpack configuration for React Native Paper and web assets

## Notes
- Icon warnings are suppressed using webpack IgnorePlugin
- Custom icon mapping is provided for MaterialCommunityIcons

## License
MIT
