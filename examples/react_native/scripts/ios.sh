#!/usr/bin/env bash
set -e

[[ " $* " == *" --open "* || " $* " == *" -o "* ]] &&
    open ios/Document.xcodeproj ||
    npx expo run:ios --device --no-bundler "$@"
