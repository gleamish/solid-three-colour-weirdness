#!/bin/bash

main() {
  rm -rf node_modules app/.vite app/node_modules solid-three
  # exit 0
  git clone https://github.com/bigmistqke/solid-three-custom.git solid-three && \
  cd solid-three && git switch next-plugin && \
  echo "copying deno.jsonc file into solid-three"
  cp ../solid-three.deno.jsonc ./deno.jsonc
  cd ..
  echo $(pwd)
  echo "installing deps with deno..."
  deno i
  echo
  echo "cd into ./app/ and run:"
  echo "deno task dev"
}

main
