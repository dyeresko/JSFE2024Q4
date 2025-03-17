import path from 'path';
import { merge } from 'webpack-merge';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import { CleanWebpackPlugin } from 'clean-webpack-plugin';
import DotenvWebpackPlugin from 'dotenv-webpack';
import devConfig from './webpack.dev.config.js';
import prodConfig from './webpack.prod.config.js';

const baseConfig = {
  entry: path.resolve(import.meta.dirname, './src/index.ts'),
  mode: 'development',
  module: {
    rules: [
      {
        test: /\.(mp3|wav|ogg)$/,
        type: "asset/resource",
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
      { test: /\.ts$/i, use: 'ts-loader' },
    ],
  },
  resolve: {
    extensions: ['.js', '.ts'],
  },
  output: {
    filename: 'index.js',
    path: path.resolve(import.meta.dirname, './dist'),
  },
  plugins: [
    new DotenvWebpackPlugin(),
    new HtmlWebpackPlugin({
      template: path.resolve(import.meta.dirname, './src/index.html'),
      filename: 'index.html',
      favicon: path.resolve(import.meta.dirname, './src/components/icons/icon.png'),
    }),
    new CleanWebpackPlugin(),
  ],
};

export default ({ mode }) => {
  const isProductionMode = mode === 'prod';
  const envConfig = isProductionMode ? devConfig : prodConfig;

  return merge(baseConfig, envConfig);
};
