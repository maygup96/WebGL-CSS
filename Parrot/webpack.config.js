const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.ts', // Your main TypeScript file,
  mode: "development",
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.ts$/, // Apply ts-loader to .ts files
        exclude: /node_modules/,
        use: 'ts-loader',
      },
      {
        test: /\.(scss|css)$/,
        use: ['style-loader', 'css-loader', 'postcss-loader'],
      }
    ],
  },
  resolve: {
    extensions: ['.ts', '.js'], // Resolve .ts and .js extensions
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', // Optional: if you have an HTML template
    }),
  ],
  devtool: 'source-map', // Enable source maps for debugging
}; 