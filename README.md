# Al-Amin Tour & Travels Mobile Bridge

This project is a professional mobile-first web application (PWA) designed to serve as a bridge between the B2B and B2C platforms of Al-Amin Tour & Travels.

## Features
- **Splash Screen**: Professional animated entry.
- **Unified Portal**: Easy switching between B2B and B2C services.
- **Mobile-Optimized UI**: Built with Tailwind CSS and Framer Motion for a native feel.
- **PWA Ready**: Can be installed on Android/iOS devices to function like a native app.

## Environment Variables
- `GEMINI_API_KEY`: For any AI-powered travel assistance (optional).
- `APP_URL`: The base URL of this application.

## Native Android Wrapper (Optional)

If you prefer a native APK over a PWA, you can wrap this application in an Android Studio project using a `WebView`.

### Key Android Implementation Details:
- **Language**: Kotlin or Java.
- **Permissions**: Add `INTERNET`, `READ_EXTERNAL_STORAGE`, `WRITE_EXTERNAL_STORAGE`, and `CAMERA` to `AndroidManifest.xml`.
- **WebView Configuration**:
  ```kotlin
  webView.settings.javaScriptEnabled = true
  webView.settings.domStorageEnabled = true
  webView.settings.allowFileAccess = true
  webView.webViewClient = object : WebViewClient() {
      override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean {
          view.loadUrl(url)
          return true
      }
  }
  ```
- **Back Button**: Override `onBackPressed` to check `webView.canGoBack()`.

This PWA provides the professional UI/UX shell, splash screen, and navigation required for a high-quality mobile experience.
