import LodashModuleReplacementPlugin from 'lodash-webpack-plugin'
import webpack from 'webpack'

module.exports = {
  mode: 'development',
  devtool: 'source-map',
  entry: {
    app: __dirname + '/index.ts',
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        loader: 'babel-loader',
      },
    ],
  },
  output: {
    path: __dirname + '/dist/',
    filename: '[name].js',
    publicPath: 'http://localhost:8000/dist',
  },
  plugins: [new LodashModuleReplacementPlugin(), new webpack.HotModuleReplacementPlugin()],
  devServer: {
    historyApiFallback: true,
    hot: true,
    port: 8001,
    open: true,
    static: {
      directory: __dirname,
    },
  },
}
