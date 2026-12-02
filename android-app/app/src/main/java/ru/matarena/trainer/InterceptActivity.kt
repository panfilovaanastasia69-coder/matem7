package ru.matarena.trainer

import android.annotation.SuppressLint
import android.content.Context
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.OnBackPressedCallback
import androidx.appcompat.app.AppCompatActivity

class InterceptActivity : AppCompatActivity() {

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        // Блокируем кнопку «Назад», чтобы окно нельзя было закрыть до решения задачи
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                // Игнорируем нажатие Назад
            }
        })

        val webView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            webViewClient = WebViewClient()
            addJavascriptInterface(InterceptBridge(this@InterceptActivity), "AndroidBridge")
            loadUrl("file:///android_asset/www/index.html?intercept=1")
        }

        setContentView(webView)
    }

    class InterceptBridge(private val activity: InterceptActivity) {
        @JavascriptInterface
        fun onTaskSolved() {
            MonitorService.markInterceptSolved(activity)
            activity.runOnUiThread {
                activity.finish()
            }
        }

        @JavascriptInterface
        fun updateDailyProgress(algSec: Int, geoSec: Int, probSec: Int) {
            activity.getSharedPreferences("matarena_prefs", Context.MODE_PRIVATE)
                .edit()
                .putInt("alg_sec", algSec)
                .putInt("geo_sec", geoSec)
                .putInt("prob_sec", probSec)
                .apply()
        }
    }
}
