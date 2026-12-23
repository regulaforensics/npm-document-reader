@file:Suppress("unused", "UNUSED_PARAMETER")

package com.regula.plugin.document.reader

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.util.Log
import androidx.appcompat.app.AppCompatActivity
import androidx.lifecycle.Lifecycle
import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.ActivityEventListener
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContext
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider
import com.facebook.react.modules.core.DeviceEventManagerModule
import com.facebook.react.modules.core.PermissionAwareActivity

var listenerCount = 0

// Args pass null arguments as nulls, null elements in arrays as nulls,
// but in maps keys with null values are removed.
lateinit var args: List<Any?>
lateinit var binding: ReactContext
val context: Context
    get() = binding.applicationContext
val activity: Activity
    get() = binding.currentActivity!!
val lifecycle: Lifecycle
    get() = (activity as AppCompatActivity).lifecycle

fun sendEvent(event: String, data: Any? = "") {
    if (listenerCount <= 0) return
    binding.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java).emit(event, data.toSendable())
}

@Suppress("UNCHECKED_CAST")
fun <T> argsNullable(index: Int): T? = when (val value = args[index]) {
    is Map<*, *> -> value.toJson()
    is List<*> -> value.toJson()
    is Double -> if (value % 1 == 0.0) value.toInt() else value
    else -> value
} as T?

fun requestPermissions(activity: Activity, permissions: Array<String>, requestCode: Int) {
    (activity as PermissionAwareActivity).requestPermissions(permissions, requestCode) { code, perms, grantResults ->
        onRequestPermissionsResult(code, perms, grantResults)
    }
}

fun startActivityForResult(activity: Activity, intent: Intent, requestCode: Int) {
    activity.startActivityForResult(intent, requestCode)
}

class RNDocumentReaderPackage : BaseReactPackage() {
    override fun getModule(name: String, reactContext: ReactApplicationContext) =
        if (name == NativeDocumentReaderSpec.NAME) RNDocumentReaderModule(reactContext) else null

    override fun getReactModuleInfoProvider() = ReactModuleInfoProvider {
        val name = NativeDocumentReaderSpec.NAME
        mapOf(name to ReactModuleInfo(name, name, false, false, false, true))
    }
}

class RNDocumentReaderModule(reactContext: ReactApplicationContext) : NativeDocumentReaderSpec(reactContext), ActivityEventListener {
    init {
        binding = reactContext
        binding.addActivityEventListener(this)
    }

    override fun addListener(eventName: String) {
        listenerCount += 1
    }

    override fun removeListeners(count: Double) {
        listenerCount -= count.toInt()
    }

    override fun onNewIntent(intent: Intent) {
        newIntent(intent)
    }

    override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        onActivityResult(requestCode, resultCode, data)
    }

    override fun exec(method: String, arguments: ReadableArray, promise: Promise) {
        args = arguments.toArrayList()
        try {
            methodCall(method) { data -> promise.resolve(data.toSendable()) }
        } catch (error: Throwable) {
            Log.e("REGULA", "Caught an exception in \"$method\" function:", error)
            promise.reject(Throwable("Unexpected error, check logs for details"))
        }
    }
}
