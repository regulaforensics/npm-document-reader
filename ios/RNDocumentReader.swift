import React

@objc(RNDocumentReader)
public class RNDocumentReader: RCTEventEmitter {
    override public func startObserving() { hasListeners = true }
    override public func stopObserving() { hasListeners = false }
    override public func supportedEvents() -> [String] {
        return [completionEvent,
                databaseProgressEvent,
                rfidOnProgressEvent,
                rfidOnChipDetectedEvent,
                rfidOnRetryReadChipEvent,
                paCertificateCompletionEvent,
                taCertificateCompletionEvent,
                taSignatureCompletionEvent,
                aaChallengeCompletionEvent,
                paceProtocolCompletionEvent,
                caProtocolCompletionEvent,
                videoEncoderCompletionEvent,
                onCustomButtonTappedEvent]
    }

    @objc
    func exec(
        _ method: String,
        newArgs: [Any],
        resolve: @escaping RCTPromiseResolveBlock,
        reject: @escaping RCTPromiseRejectBlock
    ) {
        DispatchQueue.main.async {
            plugin = self
            args = newArgs
            var didResolve = false
            let lock = NSLock()
            methodCall(method) { data in
                lock.lock()
                let alreadyResolved = didResolve
                didResolve = true
                lock.unlock()
                if !alreadyResolved { resolve(data.toSendable()) }
            }
        }
    }
}

private var hasListeners = false
private weak var plugin: RNDocumentReader?

func sendEvent(_ event: String, _ data: Any? = nil) {
    guard let plugin, hasListeners else { return }
    DispatchQueue.main.async { plugin.sendEvent(withName: event, body: data.toSendable()) }
}

func withPresenter(_ action: @escaping (UIViewController) -> Void) {
    if let presenter = RCTPresentedViewController() {
        action(presenter)
        return
    }
    print("REGULA: Cannot present Document Reader UI: no presenter available.")
}
