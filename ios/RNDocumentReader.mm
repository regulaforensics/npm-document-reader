#import <React/RCTEventEmitter.h>
#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(RNDocumentReader, RCTEventEmitter)

RCT_EXTERN_METHOD(exec: (NSString*)method
                  newArgs:(NSArray*)newArgs
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)

@end

// The old architecture uses the declarations above, the new one also needs the protocol generated from NativeDocumentReader.ts.
#ifdef RCT_NEW_ARCH_ENABLED
#import <RNDocumentReaderSpec/RNDocumentReaderSpec.h>

@interface RNDocumentReader (TurboModule) <NativeDocumentReaderSpec>
@end

@implementation RNDocumentReader (TurboModule)

- (std::shared_ptr<facebook::react::TurboModule>)getTurboModule:(const facebook::react::ObjCTurboModule::InitParams &)params {
    return std::make_shared<facebook::react::NativeDocumentReaderSpecJSI>(params);
}

@end
#endif
