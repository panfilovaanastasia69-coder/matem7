package ru.matarena.trainer

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.Service
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.Context
import android.content.Intent
import android.content.pm.ApplicationInfo
import android.content.pm.PackageManager
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.provider.Settings
import androidx.core.app.NotificationCompat
import java.util.Calendar

class MonitorService : Service() {

    private val handler = Handler(Looper.getMainLooper())
    private var accumulatedTargetMs = 0L
    private var lastCheckMs = System.currentTimeMillis()

    companion object {
        private const val CHANNEL_ID = "matarena_monitor"
        private const val CHECK_INTERVAL_MS = 5000L
        private const val DAILY_GOAL_SEC = 20 * 60
        private const val DAILY_PROB_SEC = 10 * 60

        // Целевые приложения: TikTok, MAX, Telegram, Likee, YouTube, Кинопоиск, Иви + популярные игры
        private val TARGET_PACKAGES = setOf(
            "com.zhiliaoapp.musically",      // TikTok
            "com.ss.android.ugc.trill",      // TikTok (регион)
            "ru.oneme.app",                  // Мессенджер MAX
            "org.telegram.messenger",        // Telegram
            "org.telegram.messenger.web",    // Telegram Web
            "video.like",                    // Likee
            "com.google.android.youtube",    // YouTube
            "ru.kinopoisk",                  // Кинопоиск
            "ru.ivi.client",                 // Иви
            "com.supercell.brawlstars",      // Brawl Stars
            "com.roblox.client",             // Roblox
            "com.mojang.minecraftpe",        // Minecraft
            "com.axlebolt.standoff2",        // Standoff 2
            "com.tencent.ig"                 // PUBG Mobile
        )

        @Volatile
        var isInterceptOpen = false

        fun markInterceptSolved(ctx: Context) {
            isInterceptOpen = false
            ctx.getSharedPreferences("matarena_prefs", Context.MODE_PRIVATE)
                .edit()
                .putLong("last_solved_at", System.currentTimeMillis())
                .apply()
        }
    }

    override fun onCreate() {
        super.onCreate()
        createNotificationChannel()
        startForeground(101, buildNotification())
        handler.post(pollRunnable)
    }

    private val pollRunnable = object : Runnable {
        override fun run() {
            checkForegroundApp()
            handler.postDelayed(this, CHECK_INTERVAL_MS)
        }
    }

    private fun checkForegroundApp() {
        val now = System.currentTimeMillis()
        val delta = (now - lastCheckMs).coerceIn(0L, 15000L)
        lastCheckMs = now

        if (isInterceptOpen || !Settings.canDrawOverlays(this)) return

        // До 15:00 не мешаем школе и другим урокам
        val hour = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
        if (hour < 15) return

        val fgPkg = getForegroundPackage() ?: return
        if (fgPkg == packageName) return

        if (isTrackedApp(fgPkg)) {
            accumulatedTargetMs += delta
            val prefs = getSharedPreferences("matarena_prefs", Context.MODE_PRIVATE)
            val algSec = prefs.getInt("alg_sec", 0)
            val geoSec = prefs.getInt("geo_sec", 0)
            val probSec = prefs.getInt("prob_sec", 0)
            val goalDone = algSec >= DAILY_GOAL_SEC && geoSec >= DAILY_GOAL_SEC && probSec >= DAILY_PROB_SEC

            // После 15:00: если норма 20+20 мин НЕ выполнена — каждые 30 минут; если выполнена — раз в час (60 минут)
            val thresholdMs = if (goalDone) 60 * 60 * 1000L else 30 * 60 * 1000L

            if (accumulatedTargetMs >= thresholdMs) {
                accumulatedTargetMs = 0L
                isInterceptOpen = true
                val intent = Intent(this, InterceptActivity::class.java).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
                }
                startActivity(intent)
            }
        }
    }

    private fun isTrackedApp(pkg: String): Boolean {
        if (TARGET_PACKAGES.contains(pkg)) return true
        return try {
            val appInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                packageManager.getApplicationInfo(pkg, PackageManager.ApplicationInfoFlags.of(0))
            } else {
                @Suppress("DEPRECATION")
                packageManager.getApplicationInfo(pkg, 0)
            }
            appInfo.category == ApplicationInfo.CATEGORY_GAME
        } catch (_: Exception) {
            false
        }
    }

    private fun getForegroundPackage(): String? {
        val usm = getSystemService(Context.USAGE_STATS_SERVICE) as UsageStatsManager
        val end = System.currentTimeMillis()
        val begin = end - 60_000L
        val events = usm.queryEvents(begin, end)
        val event = UsageEvents.Event()
        var lastPkg: String? = null
        while (events.hasNextEvent()) {
            events.getNextEvent(event)
            if (event.eventType == UsageEvents.Event.ACTIVITY_RESUMED) {
                lastPkg = event.packageName
            }
        }
        return lastPkg
    }

    private fun createNotificationChannel() {
        val channel = NotificationChannel(
            CHANNEL_ID,
            "МатАрена 7 — контроль",
            NotificationManager.IMPORTANCE_LOW
        )
        getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
    }

    private fun buildNotification(): Notification {
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("МатАрена 7 активна")
            .setContentText("Контроль времени и задач работает")
            .setSmallIcon(android.R.drawable.ic_menu_edit)
            .setOngoing(true)
            .build()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int = START_STICKY

    override fun onDestroy() {
        handler.removeCallbacks(pollRunnable)
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
