package ru.matarena.trainer

import android.annotation.SuppressLint
import android.app.AppOpsManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Process
import android.provider.Settings
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat

class MainActivity : AppCompatActivity() {

    private lateinit var webView: WebView
    private lateinit var setupLayout: LinearLayout
    private lateinit var statusText: TextView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }

        setupLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(40, 60, 40, 40)
        }

        statusText = TextView(this).apply {
            textSize = 16f
            text = "Для работы перехвата поверх игр на Honor выдайте 2 разрешения:"
        }

        val btnOverlay = Button(this).apply {
            text = "1. Разрешить поверх других окон"
            setOnClickListener {
                val intent = Intent(
                    Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                    Uri.parse("package:$packageName")
                )
                startActivity(intent)
            }
        }

        val btnUsage = Button(this).apply {
            text = "2. Доступ к статистике использования"
            setOnClickListener {
                startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS))
            }
        }

        setupLayout.addView(statusText)
        setupLayout.addView(btnOverlay)
        setupLayout.addView(btnUsage)

        webView = WebView(this).apply {
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = true
            webViewClient = WebViewClient()
            webChromeClient = object : WebChromeClient() {
                override fun onPermissionRequest(request: PermissionRequest) {
                    request.grant(request.resources)
                }
            }
            addJavascriptInterface(AppBridge(this@MainActivity), "AndroidBridge")
            loadUrl("file:///android_asset/www/index.html")
        }

        root.addView(setupLayout)
        root.addView(
            webView,
            LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.MATCH_PARENT
            )
        )
        setContentView(root)
    }

    override fun onResume() {
        super.onResume()
        val hasOverlay = Settings.canDrawOverlays(this)
        val hasUsage = hasUsageStatsPermission()

        if (hasOverlay && hasUsage) {
            setupLayout.visibility = android.view.View.GONE
            val svc = Intent(this, MonitorService::class.java)
            ContextCompat.startForegroundService(this, svc)
        } else {
            setupLayout.visibility = android.view.View.VISIBLE
            statusText.text = buildString {
                append("Настройка для мамы (Honor):\n")
                append(if (hasOverlay) "✅ Поверх окон: выдано\n" else "❌ Поверх окон: нужно разрешить\n")
                append(if (hasUsage) "✅ Статистика: выдано" else "❌ Статистика: нужно разрешить")
            }
        }
    }

    private fun hasUsageStatsPermission(): Boolean {
        val appOps = getSystemService(Context.APP_OPS_SERVICE) as AppOpsManager
        val mode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            appOps.unsafeCheckOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), packageName)
        } else {
            @Suppress("DEPRECATION")
            appOps.checkOpNoThrow(AppOpsManager.OPSTR_GET_USAGE_STATS, Process.myUid(), packageName)
        }
        return mode == AppOpsManager.MODE_ALLOWED
    }

    class AppBridge(private val ctx: Context) {
        @JavascriptInterface
        fun updateDailyProgress(algSec: Int, geoSec: Int, probSec: Int) {
            val prefs = ctx.getSharedPreferences("matarena_prefs", Context.MODE_PRIVATE)
            prefs.edit()
                .putInt("alg_sec", algSec)
                .putInt("geo_sec", geoSec)
                .putInt("prob_sec", probSec)
                .apply()
        }

        @JavascriptInterface
        fun onTaskSolved() {
            MonitorService.markInterceptSolved(ctx)
        }
    }
}
