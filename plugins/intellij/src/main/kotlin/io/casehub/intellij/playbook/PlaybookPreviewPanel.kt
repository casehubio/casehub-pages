package io.casehub.intellij.playbook

import com.intellij.openapi.Disposable
import com.intellij.openapi.application.ApplicationManager
import com.intellij.openapi.editor.Editor
import com.intellij.openapi.editor.LogicalPosition
import com.intellij.openapi.editor.ScrollType
import com.intellij.openapi.editor.event.CaretEvent
import com.intellij.openapi.editor.event.CaretListener
import com.intellij.openapi.editor.event.DocumentEvent
import com.intellij.openapi.editor.event.DocumentListener
import com.intellij.openapi.fileEditor.FileEditor
import com.intellij.openapi.fileEditor.FileEditorState
import com.intellij.openapi.util.Disposer
import com.intellij.openapi.util.UserDataHolderBase
import com.intellij.ui.jcef.JBCefBrowser
import com.intellij.ui.jcef.JBCefBrowserBase
import com.intellij.ui.jcef.JBCefJSQuery
import com.intellij.util.Alarm
import org.cef.browser.CefBrowser
import org.cef.browser.CefFrame
import org.cef.handler.CefLoadHandlerAdapter
import java.beans.PropertyChangeListener
import javax.swing.JComponent

class PlaybookPreviewPanel(
    private val editor: Editor,
    parentDisposable: Disposable,
) : UserDataHolderBase(), FileEditor {

    private val browser: JBCefBrowser
    private val jsQuery: JBCefJSQuery
    private val alarm = Alarm(Alarm.ThreadToUse.SWING_THREAD, this)
    private val debounceMs = 300

    init {
        val previewUrl = javaClass.getResource("/preview/playbook-preview.html")
            ?: throw IllegalStateException(
                "Playbook preview HTML not found in plugin resources. " +
                "Rebuild the plugin with the preview bundle."
            )

        browser = JBCefBrowser(previewUrl.toExternalForm())
        Disposer.register(this, browser)

        jsQuery = JBCefJSQuery.create(browser as JBCefBrowserBase)
        Disposer.register(this, jsQuery)
        jsQuery.addHandler { lineStr ->
            val line = lineStr.toIntOrNull() ?: return@addHandler null
            ApplicationManager.getApplication().invokeLater {
                if (!editor.isDisposed) {
                    editor.caretModel.moveToLogicalPosition(LogicalPosition(line, 0))
                    editor.scrollingModel.scrollToCaret(ScrollType.MAKE_VISIBLE)
                }
            }
            null
        }

        browser.jbCefClient.addLoadHandler(object : CefLoadHandlerAdapter() {
            override fun onLoadEnd(cefBrowser: CefBrowser?, frame: CefFrame?, httpStatusCode: Int) {
                if (frame?.isMain == true) {
                    pushYaml()
                    registerClickCallback()
                }
            }
        }, browser.cefBrowser)

        editor.document.addDocumentListener(object : DocumentListener {
            override fun documentChanged(event: DocumentEvent) {
                scheduleYamlUpdate()
            }
        }, this)

        editor.caretModel.addCaretListener(object : CaretListener {
            override fun caretPositionChanged(event: CaretEvent) {
                val line = event.newPosition.line
                browser.cefBrowser.executeJavaScript(
                    "if(window.syncCursorLine) window.syncCursorLine($line);",
                    browser.cefBrowser.url, 0
                )
            }
        }, this)

        Disposer.register(parentDisposable, this)
    }

    private fun scheduleYamlUpdate() {
        alarm.cancelAllRequests()
        alarm.addRequest({ pushYaml() }, debounceMs)
    }

    private fun pushYaml() {
        val yaml = editor.document.text
        val escaped = yaml
            .replace("\\", "\\\\")
            .replace("\"", "\\\"")
            .replace("\n", "\\n")
            .replace("\r", "\\r")
            .replace("\t", "\\t")
        browser.cefBrowser.executeJavaScript(
            "if(window.updateYaml) window.updateYaml(\"$escaped\");",
            browser.cefBrowser.url, 0
        )
    }

    private fun registerClickCallback() {
        val js = "if(window.registerClickCallback) window.registerClickCallback(function(line) { ${jsQuery.inject("line")} });"
        browser.cefBrowser.executeJavaScript(js, browser.cefBrowser.url, 0)
    }

    override fun getComponent(): JComponent = browser.component
    override fun getPreferredFocusedComponent(): JComponent = browser.component
    override fun getName(): String = "Playbook Preview"
    override fun setState(state: FileEditorState) {}
    override fun isModified(): Boolean = false
    override fun isValid(): Boolean = true
    override fun addPropertyChangeListener(listener: PropertyChangeListener) {}
    override fun removePropertyChangeListener(listener: PropertyChangeListener) {}
    override fun dispose() {}
}
