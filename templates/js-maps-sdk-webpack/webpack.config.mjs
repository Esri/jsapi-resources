import path from "path";

const config = {
  context: import.meta.dirname,
  entry: "./public/index.html",
  output: {
    path: path.join(import.meta.dirname, "dist"),
    chunkFilename: "chunks/[contenthash:base64url:16].js",
    publicPath: "",
    clean: true,
  },
  devServer: {
    static: {
      directory: path.join(import.meta.dirname, "dist"),
    },
  },
};

export default config;
