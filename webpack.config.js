import path from 'node:path';

import ReactRefreshPlugin from '@pmmmwh/react-refresh-webpack-plugin';
import CopyPlugin from 'copy-webpack-plugin';
import Dotenv from 'dotenv-webpack';
import HtmlWebpackPlugin from 'html-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import ProgressBarPlugin from 'progress-bar-webpack-plugin';
import webpack from 'webpack';
import { BundleAnalyzerPlugin } from 'webpack-bundle-analyzer';

const rootDir = import.meta.dirname;

export default (_, { mode }) => {
  const isProd = mode === 'production';

  return {
    context: rootDir,
    entry: './src/index.jsx',
    output: {
      path: path.join(rootDir, 'dist/'),
      publicPath: '/',
      filename: isProd ? '[name].[contenthash].bundle.js' : '[name].bundle.js',
      chunkFilename: isProd ? '[name].[contenthash].chunk.js' : '[name].chunk.js',
      clean: true
    },
    mode,
    target: 'browserslist',
    devtool: isProd ? 'source-map' : 'eval-source-map',
    devServer: { open: true },
    resolve: { extensions: ['.js', '.mjs', '.cjs', '.jsx'] },
    module: {
      rules: [
        // JS/JSX rule
        {
          test: /\.(?:[cm]?js|jsx)$/i,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                ['@babel/preset-env', { useBuiltIns: 'usage', corejs: '3.26' }],
                [
                  '@babel/preset-react',
                  {
                    // Compile JSX without requiring `import React` in every file
                    runtime: 'automatic',
                    development: !isProd
                  }
                ]
              ],
              plugins: [
                '@babel/plugin-transform-runtime',
                ...(!isProd ? ['react-refresh/babel'] : [])
              ]
            }
          }
        },
        // Stylesheet rule
        {
          test: /\.(?:s[ac]|c)ss$/i,
          use: [
            isProd ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: [
                    'postcss-normalize',
                    'postcss-preset-env',
                    ...(isProd ? ['cssnano'] : [])
                  ]
                }
              }
            },
            'sass-loader'
          ]
        },
        // Shader rule
        {
          test: /\.glsl$/i,
          type: 'asset/source'
        },
        // Image rule
        {
          test: /\.(?:avif|webp|png|jpe?g|svg)$/i,
          type: 'asset',
          generator: { filename: 'images/[name].[contenthash][ext]' }
        },
        // Font rule
        {
          test: /\.(?:woff2?|ttf|otf)$/i,
          type: 'asset',
          generator: { filename: 'fonts/[name].[contenthash][ext]' }
        }
      ]
    },
    plugins: [
      new Dotenv(),
      // Defines compile-time replacements for variables.
      new webpack.DefinePlugin({
        'process.env.NODE_ENV': JSON.stringify(mode)
      }),
      new HtmlWebpackPlugin({
        filename: 'index.html',
        template: path.join(rootDir, 'src/index.html')
      }),
      new MiniCssExtractPlugin({
        filename: isProd ? '[name].[contenthash].bundle.css' : '[name].bundle.css',
        chunkFilename: isProd ? '[name].[contenthash].chunk.css' : '[name].chunk.css'
      }),
      new CopyPlugin({ patterns: [{ from: 'public/' }] }),
      ...(isProd
        ? [
            new ProgressBarPlugin(),
            new BundleAnalyzerPlugin({
              analyzerMode: 'disabled',
              generateStatsFile: true,
              statsFilename: path.join(rootDir, 'reports/bundle-stats.json')
            })
          ]
        : [new ReactRefreshPlugin()])
    ]
  };
};
