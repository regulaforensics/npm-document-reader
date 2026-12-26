// swift-tools-version: 5.9

import PackageDescription

// React Native builds plugins through symlinks in <app>/ios/build/generated/autolinking/libs.
let isReactNative = Context.packageDirectory.contains("/autolinking/libs/")

let package = Package(
    name: "document-reader",
    platforms: [.iOS(.v16)],
    products: [.library(name: "document-reader", targets: ["document-reader"])],
    dependencies: [
        .package(url: "https://github.com/regulaforensics/DocumentReader-Swift-Package", exact: "9.13.7655-nightly"),
        // Cordova and Capacitor rewrite the cordova-ios dependency, keep it on one line.
        isReactNative
            ? .package(name: "ReactNative", path: "../../../../xcframeworks")
            : .package(url: "https://github.com/apache/cordova-ios.git", branch: "master")
    ],
    targets: [
        .target(
            name: "document-reader",
            dependencies: [
                .product(name: "DocumentReader", package: "DocumentReader-Swift-Package"),
                isReactNative ? "document-reader-objc" : .product(name: "Cordova", package: "cordova-ios")
            ],
            path: "ios",
            exclude: ["RNDocumentReader.mm", isReactNative ? "CDVDocumentReader.swift" : "RNDocumentReader.swift"]
        )
    ]
)

// Swift and Objective-C can't be in one target.
if isReactNative {
    package.dependencies.append(.package(name: "React-GeneratedCode", path: "../../../ios"))
    package.cxxLanguageStandard = .cxx20
    package.targets.append(.target(
        name: "document-reader-objc",
        dependencies: [
            .product(name: "ReactHeaders", package: "ReactNative"),
            .product(name: "ReactNativeHeaders", package: "ReactNative"),
            .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"),
            .product(name: "ReactAppHeaders", package: "React-GeneratedCode")
        ],
        path: "ios",
        sources: ["RNDocumentReader.mm"],
        publicHeadersPath: ".",
        cxxSettings: [.define("RCT_NEW_ARCH_ENABLED")]
    ))
}
