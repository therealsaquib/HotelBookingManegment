module.exports = {
  webpack: {
    configure: {
      resolve: {
        fallback: {
          "path": require.resolve("path-browserify"),
          "fs": false,
          "util": require.resolve("util/"),
          "crypto": false,
          "stream": false,
          "buffer": false,
          "os": false,
          "url": false,
          "zlib": false,
          "http": false,
          "https": false,
          "assert": false,
          "constants": false,
          "querystring": false,
          "punycode": false,
          "domain": false,
          "tty": false,
          "vm": false,
          "tls": false,
          "net": false,
          "child_process": false,
          "cluster": false,
          "dgram": false,
          "dns": false,
          "events": false,
          "freelist": false,
          "module": false,
          "process": false,
          "readline": false,
          "repl": false,
          "string_decoder": false,
          "sys": false,
          "timers": false,
          "v8": false,
          "worker_threads": false
        }
      }
    }
  }
}; 